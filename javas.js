const data = { "countries": [
	   {
		"id": 1, 
		"name": "Australia", 
		"cities": [ 
			{ 
			  "name": "Sydney, Australia",
			  "imageUrl": "https://wallpaperaccess.com/full/1722072.jpg",
			  "description": "A vibrant city known for its iconic landmarks like the Sydney Opera House and Sydney Harbour Bridge."
		    },
			{ 
			  "name": "Melbourne, Australia",
			  "imageUrl": "https://th.bing.com/th/id/R.96fea96e188b47c62355f4e2c3013ead?rik=2xQX3NtnZVbnxg&riu=http%3a%2f%2fevasion-online.com%2fimagearticle%2f2014%2f10%2fMelbourne1.jpg&ehk=HLCdB7Z2nQLkQklhb224rxI88Y0gjCOKU9FhQuzCOZ8%3d&risl=&pid=ImgRaw&r=0",
			  "description": "A cultural hub famous for its art, food, and diverse neighborhoods." 
		    }
		 ]
	   },
	   { 
		 "id": 2,
	     "name": "Japan",
		 "cities": [ 
			 { 
			   "name": "Tokyo,Japan",
			   "imageUrl": "https://1.bp.blogspot.com/-aJU4SwqOtAY/W17_5qeKIjI/AAAAAAAAGHk/_r9h76D-CAQ3l_hahQ8QJpMzkTGgbnexACLcBGAs/s1600/MOUNT-FUJI-TOKYO.jpg",
			   "description": "A bustling metropolis blending tradition and modernity, famous for its cherry blossoms and rich culture."
		     },
			 {
			    "name": "Kyoto, Japan",
				"imageUrl": "https://www.motorhomevagabond.com/wp-content/uploads/2017/01/kinkakuji1.jpg",
				 "description": "Known for its historic temples, gardens, and traditional tea houses."
			 } 
		 ] 
	   },
	   {
		 "id": 3,
		 "name": "Brazil",
		 "cities": [
			 { 
				"name": "Rio de Janeiro, Brazil",
				"imageUrl": "enter_your_image_for_rio.jpg",
				"description": "A lively city known for its stunning beaches, vibrant carnival celebrations, and iconic landmarks."
			 },
			 { 
				"name": "São Paulo, Brazil",
				"imageUrl": "https://tse3.mm.bing.net/th/id/OIP.EDfrHaBEXjoSuN2W9bMpYgHaE7?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
				"description": "The financial hub with diverse culture, arts, and a vibrant nightlife."
			}
		 ] 
	 } ],
	 "temples": [ 
		{
			 "id": 1,
			 "country": "Cambodia", 
			 "name": "Angkor Wat, Cambodia",
			 "imageUrl": "https://th.bing.com/th/id/R.f5c9d821eae2d3afd418ec041297cdfe?rik=N7YhyW7vQOvW%2fA&riu=http%3a%2f%2fgetwallpapers.com%2fwallpaper%2ffull%2f5%2f1%2f9%2f616267.jpg&ehk=VzXp6cZOycLavvjZR72Rl4uKg6YQBr4VK03NbFfoJTU%3d&risl=&pid=ImgRaw&r=0",
			 "description": "A UNESCO World Heritage site and the largest religious monument in the world."
		 },
		 { 
			"id": 2,
			"country": "India",
			"name": "Taj Mahal, India",
			"imageUrl": "https://cdn.britannica.com/86/170586-050-AB7FEFAE/Taj-Mahal-Agra-India.jpg",
			"description": "An iconic symbol of love and a masterpiece of Mughal architecture."
		 } ],
	"beaches": [ 
		{ 
			"id": 1,
			"country": "French", 
			"name": "Bora Bora, French Polynesia",
			"imageUrl": "https://weddo.agency/wp-content/uploads/2021/03/Bora-Bora-12.jpg",
			"description": "An island known for its stunning turquoise waters and luxurious overwater bungalows."
		 },
		 { 
			"id": 2,
			"country": "French",
			"name": "Copacabana Beach, Brazil",
			"imageUrl": "https://www.thedailymeal.com/sites/default/files/2017/02/24/3.%20copacabana.jpg",
			"description": "A famous beach in Rio de Janeiro, Brazil, with a vibrant atmosphere and scenic views."
		 }
	 ] } 
	 
	 function showSection(id) {
		 document.querySelectorAll("section").forEach(sec => sec.classList.remove("active"));
		 document.getElementById(id).classList.add("active");
	} 	
		 
		 

		 function loadDestinations() {
		 		   const container = document.getElementById("results-container");
		 		   container.innerHTML = "";

		 		   data.countries.forEach(country => {
		 		     country.cities.forEach(city => {
		 		       // Card wrapper
		 		       const cityDiv = document.createElement("div");
		 		       cityDiv.classList.add("city-card");

		 		       // Country name
		 		 	  const countryTitle = document.createElement("button"); 
		 		 	  countryTitle.textContent = country.name; 
		 		 	  countryTitle.classList.add("buttoncountry");
		 		 	  
		 		 	  const cityImg = document.createElement("img"); 
		 		 	  cityImg.src = city.imageUrl;
		 		 	  cityImg.classList.add("city-image"); 
		 		 	  cityImg.alt = city.name;
		 		 	  
		 		       // City name
		 		       const cityName = document.createElement("h4");
		 		       cityName.textContent = city.name;

		 		       // City description
		 		       const cityDesc = document.createElement("p");
		 		       cityDesc.textContent = city.description;
		 		       cityDesc.classList.add("citydesc");

		 		       // Button
		 		       const cityButton = document.createElement("button");
		 		       cityButton.textContent = "Visit";
		 		       cityButton.classList.add("button-visit");

		 		       // Assemble the card
		 		       cityDiv.appendChild(countryTitle);
		 		 	   cityDiv.appendChild(cityImg);
		 		       cityDiv.appendChild(cityName);
		 		       cityDiv.appendChild(cityDesc);
		 		       cityDiv.appendChild(cityButton);

		 		       container.appendChild(cityDiv);
		 		     });
		 		   });
				   
		 		 }
				 
		  
		 
	// CONTACT FORM HANDLER
	document.addEventListener("DOMContentLoaded", function () {
		 const form = document.getElementById("contact-form");
		   if (form) {
		     form.addEventListener("submit", function (e) {
		         e.preventDefault();
		         const name = document.getElementById("name").value.trim();
		         const email = document.getElementById("email").value.trim();
		         const message = document.getElementById("message").value.trim();

		         if (!name || !email || !message) {
		           alert("Please fill in all fields.");
		           return;
		         }

		         alert(`Thank you, ${name}! Your message has been sent. We'll reply to ${email} soon.`);
		         form.reset();
		     });
		   }
		 });
	

function search() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const container = document.getElementById("results-container");
  container.innerHTML = "";

  if (!query) {
    alert("Please enter a keyword (e.g., beach, temple, country)");
    return;
  }

  let resultsFound = false;

  data.countries.forEach(country => {
    const countryMatch = country.name.toLowerCase().includes(query);
    let countryDiv = null;

    // ✅ If country matches → show ALL its cities
    if (countryMatch) {
      countryDiv = document.createElement("div");
      countryDiv.classList.add("country");

      country.cities.forEach(city => {
        const cityDiv = document.createElement("div");
        cityDiv.classList.add("city-card");

        const countryTitle = document.createElement("button");
        countryTitle.textContent = country.name;
        countryTitle.classList.add("buttoncountry");

        const cityImg = document.createElement("img");
        cityImg.src = city.imageUrl;
        cityImg.alt = city.name;

        const cityName = document.createElement("h4");
        cityName.textContent = city.name;

        const cityDesc = document.createElement("p");
        cityDesc.textContent = city.description;
        cityDesc.classList.add("citydesc");

        const cityButton = document.createElement("button");
        cityButton.textContent = "Visit";
        cityButton.classList.add("button-visit");

        cityDiv.appendChild(countryTitle);
        cityDiv.appendChild(cityImg);
        cityDiv.appendChild(cityName);
        cityDiv.appendChild(cityDesc);
        cityDiv.appendChild(cityButton);

        countryDiv.appendChild(cityDiv);
      });

      container.appendChild(countryDiv);
      resultsFound = true;
    } 
    else {
      // ✅ If only a city matches → show just that one city
      country.cities.forEach(city => {
        const cityMatch =
          city.name.toLowerCase().includes(query) ||
          city.description.toLowerCase().includes(query);

        if (cityMatch) {
          if (!countryDiv) {
            countryDiv = document.createElement("div");
            countryDiv.classList.add("country");
          }

          const cityDiv = document.createElement("div");
          cityDiv.classList.add("city-card");

          const countryTitle = document.createElement("button");
          countryTitle.textContent = country.name;
          countryTitle.classList.add("buttoncountry");

          const cityImg = document.createElement("img");
          cityImg.src = city.imageUrl;
          cityImg.alt = city.name;

          const cityName = document.createElement("h4");
          cityName.textContent = city.name;

          const cityDesc = document.createElement("p");
          cityDesc.textContent = city.description;
          cityDesc.classList.add("citydesc");

          const cityButton = document.createElement("button");
          cityButton.textContent = "Visit";
          cityButton.classList.add("button-visit");

          cityDiv.appendChild(countryTitle);
          cityDiv.appendChild(cityImg);
          cityDiv.appendChild(cityName);
          cityDiv.appendChild(cityDesc);
          cityDiv.appendChild(cityButton);

          countryDiv.appendChild(cityDiv);
          resultsFound = true;
        }
      });

      if (countryDiv) {
        container.appendChild(countryDiv);
      }
    }
  });

  // --- Temples ---
  if (query.includes("temple") || query.includes("temples")) {
    if (data.temples.length > 0) {
      const templeDiv = document.createElement("div");
      templeDiv.classList.add("temples");

      data.temples.forEach(temple => {
        const tDiv = document.createElement("div");
        tDiv.classList.add("city-card");

        const tcountry = document.createElement("button");
        tcountry.textContent = temple.country;
        tcountry.classList.add("buttoncountry");

        const tImg = document.createElement("img");
        tImg.src = temple.imageUrl;
        tImg.alt = temple.name;

        const tName = document.createElement("h4");
        tName.textContent = temple.name;

        const tDesc = document.createElement("p");
        tDesc.textContent = temple.description;
        tDesc.classList.add("citydesc");

        const tButton = document.createElement("button");
        tButton.textContent = "Visit";
        tButton.classList.add("button-visit");

        tDiv.appendChild(tcountry);
        tDiv.appendChild(tImg);
        tDiv.appendChild(tName);
        tDiv.appendChild(tDesc);
        tDiv.appendChild(tButton);

        templeDiv.appendChild(tDiv);
      });

      container.appendChild(templeDiv);
      resultsFound = true;
    }
  }

  // --- Beaches ---
  if (query.includes("beach") || query.includes("beaches")) {
    if (data.beaches.length > 0) {
      const beachDiv = document.createElement("div");
      beachDiv.classList.add("beaches");

      data.beaches.forEach(beach => {
        const bDiv = document.createElement("div");
        bDiv.classList.add("city-card");
		
        const bcountry = document.createElement("button");
        bcountry.textContent = beach.country;
        bcountry.classList.add("buttoncountry");

        const bImg = document.createElement("img");
        bImg.src = beach.imageUrl;
        bImg.alt = beach.name;

        const bName = document.createElement("h4");
        bName.textContent = beach.name;

        const bDesc = document.createElement("p");
        bDesc.textContent = beach.description;
        bDesc.classList.add("citydesc");

        const bButton = document.createElement("button");
        bButton.textContent = "Visit";
        bButton.classList.add("button-visit");

        bDiv.appendChild(bcountry);
        bDiv.appendChild(bImg);
        bDiv.appendChild(bName);
        bDiv.appendChild(bDesc);
        bDiv.appendChild(bButton);

        beachDiv.appendChild(bDiv);
      });

      container.appendChild(beachDiv);
      resultsFound = true;
    }
  }

  if (!resultsFound) {
    container.innerHTML = `<p>No results found for "<b>${query}</b>". Try another keyword.</p>`;
  }

  showSection("home");
}

    
function clearSearch() { 
	
	document.getElementById("searchInput").value = ""; 
	
	const container = document.getElementById("results-container"); 
	if (container) {
		 container.innerHTML = ""; 
	 } 
	showSection("home"); 
}