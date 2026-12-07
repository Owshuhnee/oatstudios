namespace OatStudios.Api.Models;

/// <summary>
/// A product we sell in the shop (for now, mostly 3D printed keychains).
/// Entity Framework Core turns this class into a "Products" table in the database:
/// each property becomes a column, and each Product object becomes a row.
/// </summary>
public class Product
{
    // "Id" is the primary key. EF Core spots the name and makes it auto-increment.
    public int Id { get; set; }

    public string Name { get; set; } = string.Empty;

    // A URL-friendly version of the name, e.g. "custom-name-keychain".
    // Nicer than /products/3 in the browser's address bar.
    public string Slug { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    // Always use decimal (not double) for money, so you never get 9.989999999.
    // Prices are in NZD and include GST.
    public decimal Price { get; set; }

    public string Category { get; set; } = string.Empty;

    // The filament colours this product can be printed in.
    // EF Core stores a list of strings as a JSON text column automatically.
    public List<string> Colours { get; set; } = new();

    // Path to the product photo. Later these will live in AWS S3.
    public string ImageUrl { get; set; } = string.Empty;

    // True when the customer can add their own name or text (phase 2).
    public bool IsCustomisable { get; set; }

    public bool InStock { get; set; } = true;
}
