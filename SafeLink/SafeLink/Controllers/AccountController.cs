using Microsoft.AspNetCore.Mvc;

namespace SafeLink.Controllers
{
    public class AccountController : Controller
    {
        public IActionResult Index()
        {
            ViewBag.sessionId = HttpContext.Session.GetString("id");
            ViewBag.sessionUserName = HttpContext.Session.GetString("username");
            ViewBag.lastSearch = HttpContext.Session.GetString("lastSearch");
            return View();
        }
    }
}
