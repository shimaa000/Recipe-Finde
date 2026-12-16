<?php
// ---------- Database connection constants (same idea as Lab 7) ----------
define("DB_HOST", "localhost");
define("DB_USER", "recipe_user");
define("DB_PASS", "recipe123");
define("DB_NAME", "recipe_finder");

$message = "";
$messageType = "";

// ---------- Catch form data with PHP and save it ----------
if ($_SERVER["REQUEST_METHOD"] === "POST") {

    // 1. Create the connection and check if it is successful
    $conn = mysqli_connect(DB_HOST, DB_USER, DB_PASS, DB_NAME);

    if (!$conn) {
        $message = "Connection failed: " . mysqli_connect_error();
        $messageType = "error";
    } else {
        // 2. Catch the form data
        $name     = trim($_POST["name"] ?? "");
        $email    = trim($_POST["email"] ?? "");
        $category = trim($_POST["category"] ?? "");
        $rating   = (int) ($_POST["rating"] ?? 0);
        $comment  = trim($_POST["comment"] ?? "");

        // Server-side check (in case JavaScript is disabled)
        if ($name === "" || $email === "" || $category === "" || $rating < 1 || $rating > 5 || $comment === "") {
            $message = "Please fill in all fields.";
            $messageType = "error";
        } else {
            // 3. Save all the form data to the table
            $stmt = mysqli_prepare($conn,
                "INSERT INTO feedback (name, email, category, rating, comment) VALUES (?, ?, ?, ?, ?)");
            mysqli_stmt_bind_param($stmt, "sssis", $name, $email, $category, $rating, $comment);

            // 4. Check if the data was written successfully
            if (mysqli_stmt_execute($stmt)) {
                $message = "Thank you, " . htmlspecialchars($name) . "! Your feedback was saved successfully.";
                $messageType = "success";
            } else {
                $message = "Error saving data: " . mysqli_error($conn);
                $messageType = "error";
            }
            mysqli_stmt_close($stmt);
        }
        mysqli_close($conn);
    }
}
?>
<!DOCTYPE html>
<html lang="en">
 <head>
  <meta charset="utf-8"/>
  <meta content="width=device-width, initial-scale=1.0" name="viewport"/>
  <title>Feedback | Recipe Finder</title>
  <link href="https://fonts.googleapis.com" rel="preconnect"/>
  <link crossorigin="" href="https://fonts.gstatic.com" rel="preconnect"/>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&amp;family=Playfair+Display:wght@500;600;700&amp;display=swap" rel="stylesheet"/>
  <link href="css/style.css" rel="stylesheet"/>

  <script>
   // Check that no form field is empty (called from the form's onsubmit attribute)
   function verifyform() {
     var name     = document.getElementById("name").value.trim();
     var email    = document.getElementById("email").value.trim();
     var category = document.getElementById("category").value;
     var rating   = document.getElementById("rating").value;
     var comment  = document.getElementById("comment").value.trim();

     if (name === "" || email === "" || category === "" || rating === "" || comment === "") {
       alert("Please fill in all the fields before submitting.");
       return false;   // stop the form from being sent
     }
     return true;      // all fields are filled, send the form
   }
  </script>
 </head>
 <body>
  <header class="site-header">
   <a class="logo" href="index.html">
    <span class="logo-mark">R</span>
    recipe<span>finder</span>
   </a>
   <nav aria-label="Main navigation" class="main-nav" id="mainNav">
    <a href="index.html">Home</a>
    <a href="explore.html">Explore</a>
    <a href="favorites.html">Favorites <span class="favorite-count" id="favoriteCount">0</span></a>
    <a class="active" href="feedback.php">Feedback</a>
   </nav>
   <a class="header-cta" href="explore.html">Find a recipe <span>&nearrow;</span></a>
   <button type="button" aria-label="Open navigation" aria-controls="mainNav" aria-expanded="false" class="menu-toggle" id="menuToggle">☰</button>
  </header>

  <main>
   <section class="section-wrap feedback-section">
    <p class="eyebrow">WE'D LOVE TO HEAR FROM YOU</p>
    <h1>Share your <em>feedback</em></h1>
    <p class="hero-description">Tell us which recipes you enjoy and how we can make Recipe Finder better.</p>

    <?php if ($message !== ""): ?>
     <div class="form-message <?php echo $messageType; ?>"><?php echo $message; ?></div>
    <?php endif; ?>

    <form class="feedback-form" method="post" action="feedback.php" onsubmit="return verifyform()">
     <label for="name">Name</label>
     <input type="text" id="name" name="name" placeholder="Your name"/>

     <label for="email">Email</label>
     <input type="email" id="email" name="email" placeholder="you@example.com"/>

     <label for="category">Favorite category</label>
     <select id="category" name="category">
      <option value="">-- Select a category --</option>
      <option>Breakfast</option>
      <option>Lunch</option>
      <option>Dinner</option>
      <option>Desserts</option>
      <option>Drinks</option>
      <option>Healthy</option>
     </select>

     <label for="rating">Rate the website</label>
     <select id="rating" name="rating">
      <option value="">-- Select a rating --</option>
      <option value="5">5 - Excellent</option>
      <option value="4">4 - Very good</option>
      <option value="3">3 - Good</option>
      <option value="2">2 - Fair</option>
      <option value="1">1 - Poor</option>
     </select>

     <label for="comment">Comments</label>
     <textarea id="comment" name="comment" rows="4" placeholder="Write your feedback..."></textarea>

     <button type="submit" class="solid-link">Submit feedback</button>
    </form>
   </section>
  </main>

  <footer class="site-footer">
   <a class="logo" href="index.html"><span class="logo-mark">R</span> recipe<span>finder</span></a>
   <p>Made for the love of good food.</p>
   <span>&copy; 2026 Recipe Finder</span>
  </footer>
  <script src="js/recipes.js"></script>
  <script src="js/main.js"></script>
 </body>
</html>
