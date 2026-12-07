using Microsoft.EntityFrameworkCore;
using OatStudios.Api.Data;

var builder = WebApplication.CreateBuilder(args);

// ---- 1. Register services (things the app needs) ----

// Controllers handle the HTTP requests (see Controllers/ProductsController.cs).
builder.Services.AddControllers();

// OpenAPI describes our API so tools can list every endpoint.
// While running in Development, see it at http://localhost:5115/openapi/v1.json
builder.Services.AddOpenApi();

// The database. SQLite is a single file (oatstudios.db), which is perfect for learning.
// The connection string lives in appsettings.json. Later we can swap this one line
// for PostgreSQL or SQL Server on AWS RDS.
builder.Services.AddDbContext<ShopDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Shop")));

// CORS lets the React app (a different "origin") call this API from the browser.
// In development the Vite proxy means we don't strictly need it, but it's here
// so you can see how it works and for when the frontend is hosted separately.
const string FrontendCors = "Frontend";
builder.Services.AddCors(options =>
{
    options.AddPolicy(FrontendCors, policy =>
        policy.WithOrigins("http://localhost:5173") // Vite's dev server
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

// ---- 2. Create the database if it doesn't exist yet ----
// EnsureCreated() builds the tables and inserts the seed data the first time.
// It's the simplest option while learning. Later we'll switch to EF Core
// migrations, which can update an existing database without losing data.
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<ShopDbContext>();
    db.Database.EnsureCreated();
}

// ---- 3. Configure the request pipeline (runs for every request, in order) ----
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseCors(FrontendCors);
app.MapControllers();

app.Run();
