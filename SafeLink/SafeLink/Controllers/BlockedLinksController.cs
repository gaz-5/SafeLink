using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using SafeLink.Data;
using SafeLink.Models;

namespace SafeLink.Controllers
{
    [Authorize]
    public class BlockedLinksController : Controller
    {
        private readonly ApplicationDbContext _context;

        public BlockedLinksController(ApplicationDbContext context)
        {
            _context = context;
        }

        public async Task<IActionResult> Index()
        {
            return View(await _context.BlockedLink.ToListAsync());
        }

        public async Task<IActionResult> Details(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var blockedlink = await _context.BlockedLink
                .FirstOrDefaultAsync(m => m.id == id);
            if (blockedlink == null)
            {
                return NotFound();
            }

            return View(blockedlink);
        }

        public IActionResult Create()
        {
            return View();
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Create([Bind("id,Link,Reason,OriginLink")] BlockedLink blockedlink)
        {
            if (ModelState.IsValid)
            {
                _context.Add(blockedlink);
                await _context.SaveChangesAsync();
                return RedirectToAction(nameof(Index));
            }
            return View(blockedlink);
        }

        public async Task<IActionResult> Edit(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var blockedlink = await _context.BlockedLink.FindAsync(id);
            if (blockedlink == null)
            {
                return NotFound();
            }
            return View(blockedlink);
        }

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Edit(int? id, [Bind("id,Link,Reason,OriginLink")] BlockedLink blockedlink)
        {
            if (id != blockedlink.id)
            {
                return NotFound();
            }

            if (ModelState.IsValid)
            {
                try
                {
                    _context.Update(blockedlink);
                    await _context.SaveChangesAsync();
                }
                catch (DbUpdateConcurrencyException)
                {
                    if (!BlockedLinkExists(blockedlink.id))
                    {
                        return NotFound();
                    }
                    else
                    {
                        throw;
                    }
                }
                return RedirectToAction(nameof(Index));
            }
            return View(blockedlink);
        }

        public async Task<IActionResult> Delete(int? id)
        {
            if (id == null)
            {
                return NotFound();
            }

            var blockedlink = await _context.BlockedLink
                .FirstOrDefaultAsync(m => m.id == id);
            if (blockedlink == null)
            {
                return NotFound();
            }

            return View(blockedlink);
        }

        [HttpPost, ActionName("Delete")]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> DeleteConfirmed(int? id)
        {
            var blockedlink = await _context.BlockedLink.FindAsync(id);
            if (blockedlink != null)
            {
                _context.BlockedLink.Remove(blockedlink);
            }

            await _context.SaveChangesAsync();
            return RedirectToAction(nameof(Index));
        }

        public IActionResult SearchForm()
        {
            return View();
        }

        public async Task<IActionResult> ShowSearchFormResult(string SearchLink)
        {
            SearchLink ??= "";
            HttpContext.Session.SetString("lastSearch", SearchLink);

            var results = await _context.BlockedLink
                .Where(j => j.Link.Contains(SearchLink) ||
                            (j.Reason != null && j.Reason.Contains(SearchLink)))
                .ToListAsync();

            return View("Index", results);
        }

        private bool BlockedLinkExists(int? id)
        {
            return _context.BlockedLink.Any(e => e.id == id);
        }
    }
}