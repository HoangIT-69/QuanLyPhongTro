using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using QuanLyPhongTro.Server.Models;

namespace QuanLyPhongTro.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TenantController : ControllerBase
    {
        private readonly AppDbContext _context;

        public TenantController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Tenant>>> GetTenants()
        {
            return await _context.Tenants
                .Include(t => t.User)
                .ToListAsync();
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Tenant>> GetTenant(int id)
        {
            var tenant = await _context.Tenants
                .Include(t => t.User)
                .FirstOrDefaultAsync(t => t.TenantId == id);

            if (tenant == null)
            {
                return NotFound();
            }
            return tenant;
        }

        [HttpPost]
        public async Task<ActionResult<Tenant>> PostTenant(Tenant tenant)
        {
            // Kiểm tra xem UserId có tồn tại không nếu được cung cấp
            if (tenant.UserId.HasValue)
            {
                var userExists = await _context.Users.AnyAsync(u => u.UserId == tenant.UserId);
                if (!userExists)
                {
                    return BadRequest("User không tồn tại");
                }
            }

            tenant.CreatedAt = DateTime.Now; // Tự động set thời gian tạo
            _context.Tenants.Add(tenant);
            await _context.SaveChangesAsync();

            // Load thông tin User trước khi trả về
            await _context.Entry(tenant)
                .Reference(t => t.User)
                .LoadAsync();

            return CreatedAtAction(nameof(GetTenant), new { id = tenant.TenantId }, tenant);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> PutTenant(int id, Tenant tenant)
        {
            if (id != tenant.TenantId)
            {
                return BadRequest();
            }

            // Kiểm tra xem UserId có tồn tại không nếu được cung cấp
            if (tenant.UserId.HasValue)
            {
                var userExists = await _context.Users.AnyAsync(u => u.UserId == tenant.UserId);
                if (!userExists)
                {
                    return BadRequest("User không tồn tại");
                }
            }

            // Lấy CreatedAt từ database để tránh mất thông tin
            var existingTenant = await _context.Tenants
                .AsNoTracking()
                .FirstOrDefaultAsync(t => t.TenantId == id);

            if (existingTenant != null)
            {
                tenant.CreatedAt = existingTenant.CreatedAt;
            }

            _context.Entry(tenant).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!await _context.Tenants.AnyAsync(e => e.TenantId == id))
                {
                    return NotFound();
                }
                throw;
            }

            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteTenant(int id)
        {
            var tenant = await _context.Tenants
                .Include(t => t.Contracts) // Include Contracts để kiểm tra ràng buộc
                .FirstOrDefaultAsync(t => t.TenantId == id);

            if (tenant == null)
            {
                return NotFound();
            }

            // Kiểm tra xem tenant có contracts không
            if (tenant.Contracts != null && tenant.Contracts.Any())
            {
                return BadRequest("Không thể xóa tenant vì có contracts liên quan");
            }

            _context.Tenants.Remove(tenant);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}