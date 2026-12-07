using Microsoft.EntityFrameworkCore;
using OatStudios.Api.Models;

namespace OatStudios.Api.Data;

/// <summary>
/// The DbContext is our "doorway" to the database.
/// Each DbSet property is a table we can query with LINQ, e.g.
///   db.Products.Where(p => p.InStock).ToList();
/// </summary>
public class ShopDbContext : DbContext
{
    // The options (which database, connection string) are passed in from Program.cs.
    public ShopDbContext(DbContextOptions<ShopDbContext> options) : base(options)
    {
    }

    public DbSet<Product> Products => Set<Product>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Slugs are used in URLs, so no two products may share one.
        modelBuilder.Entity<Product>()
            .HasIndex(p => p.Slug)
            .IsUnique();

        // Seed data: these rows are inserted when the database is first created,
        // so the shop has something to show straight away.
        modelBuilder.Entity<Product>().HasData(SeedData.Products);
    }
}
