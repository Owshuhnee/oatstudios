using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OatStudios.Api.Data;
using OatStudios.Api.Models;

namespace OatStudios.Api.Controllers;

/// <summary>
/// Handles every request that starts with /api/products.
/// [ApiController] gives us automatic 400 errors for bad input and JSON responses.
/// </summary>
[ApiController]
[Route("api/[controller]")] // [controller] becomes "products" (the class name minus "Controller")
public class ProductsController : ControllerBase
{
    private readonly ShopDbContext _db;

    // ASP.NET Core "injects" the DbContext for us (dependency injection),
    // because we registered it in Program.cs with AddDbContext.
    public ProductsController(ShopDbContext db)
    {
        _db = db;
    }

    // GET /api/products
    // GET /api/products?category=Keychains
    [HttpGet]
    public async Task<ActionResult<List<Product>>> GetAll([FromQuery] string? category)
    {
        // Start with all products. Nothing runs against the database yet:
        // EF Core builds up a SQL query until we call ToListAsync().
        IQueryable<Product> query = _db.Products;

        if (!string.IsNullOrWhiteSpace(category))
        {
            query = query.Where(p => p.Category == category);
        }

        var products = await query.OrderBy(p => p.Name).ToListAsync();
        return Ok(products);
    }

    // GET /api/products/kiwi-bird-keychain
    [HttpGet("{slug}")]
    public async Task<ActionResult<Product>> GetBySlug(string slug)
    {
        var product = await _db.Products.FirstOrDefaultAsync(p => p.Slug == slug);

        if (product is null)
        {
            return NotFound(); // sends HTTP 404
        }

        return Ok(product);
    }
}
