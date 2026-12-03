
import { useEffect, useState } from "react";
import Handlebars from "handlebars";
import "./App.css";

// Custom Handlebars helper
Handlebars.registerHelper("formatCurrency", function (price) {
  return "$" + Number(price).toFixed(2);
});

function App() {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch product from API
  useEffect(() => {
    fetch("https://dummyjson.com/products/1")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch product");
        }
        return response.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Handlebars template
  const templateSource = `
    <div class="product-card">
      <h2>{{title}}</h2>

      <p class="price">
        Price: {{formatCurrency price}}
      </p>

      <p class="discount">
        Discount: {{discountPercentage}}%
      </p>

      <h3>Product Tags:</h3>

      <div class="tags">
        {{#each tags}}
          <span class="tag {{#if @first}}first-tag{{/if}}">
            {{this}}
          </span>
        {{/each}}
      </div>
    </div>
  `;

  const template = Handlebars.compile(templateSource);

  // Loading state
  if (loading) {
    return <h2>Loading product...</h2>;
  }

  // Error state
  if (error) {
    return <h2>Error: {error}</h2>;
  }

  // Display product
  return (
    <div className="container">
      <h1>Product Details</h1>

      <div
        dangerouslySetInnerHTML={{
          __html: template(product),
        }}
      />
    </div>
  );
}

export default App;
