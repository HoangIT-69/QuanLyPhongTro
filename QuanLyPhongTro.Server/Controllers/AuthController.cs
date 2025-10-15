using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using QuanLyPhongTro.Server.Models;

namespace QuanLyPhongTro.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        public class LoginRequest
        {
            public string Username { get; set; }
            public string Password { get; set; }
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest request)
        {
            // Tìm user theo username và password (nên hash password trong thực tế)
            var user = await _context.Users
                .Include(u => u.UserRoles)
                    .ThenInclude(ur => ur.Role)
                .FirstOrDefaultAsync(u => u.UserName == request.Username && u.PasswordHash == request.Password);

            if (user == null)
            {
                return Unauthorized(new { message = "Sai tài khoản hoặc mật khẩu!" });
            }

            // Lấy danh sách role
            var roles = user.UserRoles.Select(ur => ur.Role.RoleName).ToList();

            // Trả về thông tin user và roles (token là giả lập, bạn có thể bổ sung JWT sau)
            return Ok(new
            {
                userId = user.UserId,
                userName = user.UserName,
                fullName = user.FullName,
                roles = roles,
                token = "dummy-token"
            });
        }
    }
}