using OatStudios.Api.Models;

namespace OatStudios.Api.Data;

/// <summary>
/// Sample products so the shop isn't empty while you develop.
/// Swap these for your real products, prices and photos whenever you like.
/// Tip: if you change this file, delete oatstudios.db and restart the API
/// so the database is created again with the new data.
/// </summary>
public static class SeedData
{
    public static readonly Product[] Products =
    {
        new Product
        {
            Id = 1,
            Name = "Custom Name Keychain",
            Slug = "custom-name-keychain",
            Description = "Your name (or any word up to 12 letters) printed in bold, chunky letters. A great gift for kids' school bags.",
            Price = 12.00m,
            Category = "Keychains",
            Colours = new List<string> { "Black", "White", "Red", "Blue", "Purple", "Glow in the dark" },
            ImageUrl = "/images/name-keychain.svg",
            IsCustomisable = true,
        },
        new Product
        {
            Id = 2,
            Name = "Kiwi Bird Keychain",
            Slug = "kiwi-bird-keychain",
            Description = "A little kiwi to keep your keys company. Designed in Fusion and printed in Tauranga.",
            Price = 10.00m,
            Category = "Keychains",
            Colours = new List<string> { "Brown", "Green", "Black" },
            ImageUrl = "/images/kiwi-keychain.svg",
        },
        new Product
        {
            Id = 3,
            Name = "Silver Fern Keychain",
            Slug = "silver-fern-keychain",
            Description = "A classic silver fern shape with a strong ring loop.",
            Price = 10.00m,
            Category = "Keychains",
            Colours = new List<string> { "Silver", "Black", "White" },
            ImageUrl = "/images/fern-keychain.svg",
        },
        new Product
        {
            Id = 4,
            Name = "Flexi Dragon",
            Slug = "flexi-dragon",
            Description = "A print-in-place articulated dragon that wiggles. Comes in rainbow silk filament.",
            Price = 25.00m,
            Category = "Fidget Toys",
            Colours = new List<string> { "Rainbow silk", "Gold silk" },
            ImageUrl = "/images/flexi-dragon.svg",
        },
        new Product
        {
            Id = 5,
            Name = "Phone Stand",
            Slug = "phone-stand",
            Description = "A sturdy desk stand that fits most phones, with or without a case.",
            Price = 15.00m,
            Category = "Desk",
            Colours = new List<string> { "Black", "White", "Grey" },
            ImageUrl = "/images/phone-stand.svg",
            InStock = false,
        },
    };
}
