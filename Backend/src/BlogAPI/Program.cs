using BlogAPI.Infrastruture.Data;
using BlogAPI.Infrastruture.UnitOfWork;
using BlogAPI.Services.UserService;
using FluentValidation.AspNetCore;
using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();

// Add FluentValidation support for model validation
builder.Services.AddHttpContextAccessor();

// 2. Add FluentValidation support for model validation
// Adds MVC controllers again, but this time with FluentValidation integration.
builder.Services.AddControllers().AddFluentValidation(fv =>
{
    // Automatically discovers and registers all FluentValidation validators defined in the assembly where 'Program' class resides.
    fv.RegisterValidatorsFromAssemblyContaining<Program>();
});

builder.Services.AddDbContext<AppDbContext>(options =>
{
    // Use connection string from configuration (appsettings.json)
    options.UseSqlServer(builder.Configuration.GetConnectionString("BlogDefaultConnection"));

    // Use NoTracking query behavior for improved performance on read-only queries
    options.UseQueryTrackingBehavior(QueryTrackingBehavior.NoTracking);
});

// Register custom services for dependency injection
builder.Services.AddScoped<IUserService, UserService>();

builder.Services.AddScoped<IUnitOfWork, UnitOfWork>();


builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAllOrigins",
        builder => builder.WithOrigins("http://localhost:3000")
                          .AllowAnyMethod()
                          .AllowAnyHeader()
                          .AllowCredentials());
});

// Add Swagger services
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = "Systme de Gestion de Blog Collaboratif", Version = "v1" });
});

builder.Services.AddMvc();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

var app = builder.Build();

// Configure the HTTP request pipeline.

if (app.Environment.IsDevelopment())
{
    app.UseSwagger(c =>
    {
        c.OpenApiVersion = OpenApiSpecVersion.OpenApi2_0;
    });

    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "Systme de Gestion de Blog Collaboratif V1");
    });
}

app.UseHttpsRedirection();

app.UseCors("AllowAllOrigins");

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
