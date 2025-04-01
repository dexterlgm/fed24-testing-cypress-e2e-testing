describe("Movie Search", () => {
	beforeEach(() => {
		cy.visit("/");

		// Make sure page has loaded
		cy.get(".form-control").should("be.visible");
	});

	const title = "The Matrix";

	context("Happy paths", () => {
		it.skip("should show a loading spinner while searching", () => {
			// Search with a valid title
			cy.get(".form-control").type(`${title}{enter}`);

			// Check for spinner
			cy.get("#loading-wrapper").should("be.visible");
		});

		it.skip("should remove loading spinner when search is finished", () => {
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

		it.skip("should search for 'The Matrix' and get at least 6 results", () => {
			// Search with a valid title
			cy.get(".form-control").type(`${title}{enter}`);

			// Wait for list of movies to load
			cy.get(".movie-list").should("be.visible");

			// Check that the list contains at least 6 movies
			cy.get(".movie-list-item").eq(5).should("be.visible");
		});

		it.skip("should search and click on the first result, new page shows the correct movie", () => {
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
		it.skip("should mock a search AND get-request for 'The Matrix' and get data from two fixtures", () => {});
	});

	context("Unhappy paths", () => {
		it.skip("should not allow users to do empty searches", () => {
			// Press enter without searching
			cy.get(".form-control").type("{enter}");

			// Check for alert
			cy.get("[role='alert'] > p")
				.should("be.visible")
				.contains("tried to search");
		});

		it.skip("should not allow searches under 3 chars", () => {
			// Type 2 chars and press enter
			cy.get(".form-control").type("12{enter}");

			// Check for alert
			cy.get("[role='alert'] > p")
				.should("be.visible")
				.contains("3 characters long");
		});

		it.skip("should search for 'Cat Memes' and get no results", () => {
			// Search for "Cat Memes"
			cy.get(".form-control").type("Cat Memes{enter}");

			// Check for alert
			cy.get("[role='alert'] > p")
				.should("be.visible")
				.contains("not found");
		});

		it.skip("should open path for a film with the ID 'tt1337' and show an error", () => {
			// Open path for movie
			cy.visit("/movies/tt1337");

			// Check for alert
			cy.get("[role='alert'] > p")
				.should("be.visible")
				.contains("Haxx0r");
		});

		it.skip("should open path for a film that doesn't exist and show an error", () => {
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
