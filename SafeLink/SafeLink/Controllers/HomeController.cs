using Microsoft.AspNetCore.Mvc;
using SafeLink.Models;
using System.Diagnostics;

namespace SafeLink.Controllers
{
    public class HomeController : Controller
    {
        private void SetCookies(string cookieName, string cookieValue)
        {
            CookieOptions options = new CookieOptions
            {
                Expires = DateTime.Now.AddDays(15),
                HttpOnly = true,
                Secure = true,
                SameSite = SameSiteMode.Strict
            };
            Response.Cookies.Append(cookieName, cookieValue, options);
        }

        private void SetSession(string key, string value)
        {
            HttpContext.Session.SetString(key, value);
        }

        public IActionResult Index()
        {
            if (HttpContext.Session.GetString("id") == null)
            {
                SetSession("id", Guid.NewGuid().ToString());
            }

            if (User.Identity != null && User.Identity.IsAuthenticated)
            {
                SetCookies("userName", User.Identity.Name ?? "unknown");
                SetSession("username", User.Identity.Name ?? "unknown");
            }
            else
            {
                SetCookies("userName", "guest");
                SetSession("username", "guest");
            }

            SetCookies("browserName", Request.Headers["User-Agent"].ToString());

            return Redirect("/index.html");
        }

        public IActionResult Privacy()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}
