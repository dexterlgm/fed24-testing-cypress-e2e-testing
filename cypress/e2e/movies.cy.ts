describe("Movie Search", () => {
	beforeEach(() => {
		cy.visit("/");

		// Make sure page has loaded
		cy.get(".form-control").should("be.visible");
	});

	const title = "The Matrix";

	context("Happy paths", () => {
		it("should show a loading spinner while searching", () => {
			// Search with a valid title
			cy.get(".form-control").type(`${title}{enter}`);

			// Check for spinner
			cy.get("#loading-wrapper").should("be.visible");
		});

		it("should remove loading spinner when search is finished", () => {
			// Search with a valid title
			cy.get(".form-control").type(`${title}{enter}`);

			// Check for spinner
			cy.get("#loading-wrapper")
				.should("be.visible")
				.then(() => {
					// Wait for the list of movies to be loaded
					cy.get(".movie-list")
						.should("be.visible")
						// Make sure the spinner has been removed
						.then(() => {
							cy.get("#loading-wrapper").should("not.exist");
						});
				});
		});

		it("should search for 'The Matrix' and get at least 6 results", () => {
			// Search with a valid title
			cy.get(".form-control").type(`${title}{enter}`);

			// Wait for list of movies to load
			cy.get(".movie-list").should("be.visible");

			// Check that the list contains at least 6 movies
			cy.get(".movie-list-item").eq(5).should("be.visible");
		});

		it("should search and click on the first result, new page shows the correct movie", () => {
			// Search with a valid title
			cy.get(".form-control").type(`${title}{enter}`);

			// Wait for list of movies to load
			cy.get(".movie-list").should("be.visible");

			// Get the first movie
			cy.get(".movie-list-item > div")
				.eq(0)
				.should("be.visible")
				.within(() => {
					// Click the link for more details
					cy.get(".card-link").click();
				})
				// Get the ID of the clicked movie
				.invoke("attr", "data-imdb-id")
				.then((movieId) => {
					// Compare the pathname with the movie ID
					cy.location("pathname").should(
						"equal",
						`/movies/${movieId}`
					);
				});
		});
		it("should mock a search AND get-request for 'The Matrix' and get data from two fixtures", () => {
			// Intercepting the API used for searching
			cy.intercept(
				"GET",
				"https://www.omdbapi.com/?s=The%20Matrix&type=movie&apikey=c407a477",
				{ fixture: "matrixsearch.json" }
			).as("matrixSearch");

			// Intercepting the API used for details about the movie
			cy.intercept(
				"GET",
				"https://www.omdbapi.com/?i=tt0133093&apikey=c407a477",
				{ fixture: "matrixdetails.json" }
			).as("matrixDetails");

			cy.get(".form-control").type("The Matrix{enter}");

			cy.wait("@matrixSearch");

			// Get first result and click
			cy.get(".movie-list-item")
				.should("be.visible")
				.eq(0)
				.within(() => {
					cy.get(".card-title")
						.invoke("prop", "textContent")
						.should("equal", "The Matrix");
					cy.get(".card-body > .card-link").click();
				});

			// Ensure the pathname of the movie we clicked on and movie we're getting the details of align
			cy.location("pathname").should("contain", "tt0133093");

			cy.wait("@matrixDetails");

			// Check so that details ended up in correct places
			cy.get(".card-body").within(() => {
				cy.get(".card-title").should("contain", "The Matrix");
				cy.get(".card-subtitle").should("contain", "1999");
				cy.get(".card-text").should(
					"contain",
					"When a beautiful stranger leads computer hacker Neo"
				);

				cy.get(".list-group").within(() => {
					cy.contains(".list-group-item", "Genre:").should(
						"contain",
						"Action, Sci-Fi"
					);
					cy.contains(".list-group-item", "Director:").should(
						"contain",
						"Lana Wachowski, Lilly Wachowski"
					);
					cy.contains(".list-group-item", "Actors:").should(
						"contain",
						"Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss"
					);
					cy.contains(".list-group-item", "Runtime:").should(
						"contain",
						"136 min"
					);
					cy.contains(".list-group-item", "IMDB Rating:").should(
						"contain",
						"8.7"
					);
				});
			});
		});
	});

	context("Unhappy paths", () => {
		it("should not allow users to do empty searches", () => {
			// Press enter without searching
			cy.get(".form-control").type("{enter}");

			// Check for alert
			cy.get("[role='alert'] > p")
				.should("be.visible")
				.contains("tried to search");
		});

		it("should not allow searches under 3 chars", () => {
			// Type 2 chars and press enter
			cy.get(".form-control").type("12{enter}");

			// Check for alert
			cy.get("[role='alert'] > p")
				.should("be.visible")
				.contains("3 characters long");
		});

		it("should search for 'Cat Memes' and get no results", () => {
			// Search for "Cat Memes"
			cy.get(".form-control").type("Cat Memes{enter}");

			// Check for alert
			cy.get("[role='alert'] > p")
				.should("be.visible")
				.contains("not found");
		});

		it("should open path for a film with the ID 'tt1337' and show an error", () => {
			// Open path for movie
			cy.visit("/movies/tt1337");

			// Check for alert
			cy.get("[role='alert'] > p")
				.should("be.visible")
				.contains("Haxx0r");
		});

		it("should open path for a film that doesn't exist and show an error", () => {
			// Open path for movie
			cy.visit("/movies/tt73737373");

			// Check for alert
			cy.get("[role='alert'] > p")
				.should("be.visible")
				.contains("Incorrect IMDb ID");
		});

		it("should search for 'The Postman always rings twice' and show an error after 5+ seconds", () => {
			// Search for "The Postman always rings twice"
			cy.get(".form-control").type(
				"The Postman always rings twice{enter}"
			);

			// Check for alert after increased time
			cy.get("[role='alert'] > p", { timeout: 8000 })
				.should("be.visible")
				.contains("Does he, really?");
		});
	});
});
