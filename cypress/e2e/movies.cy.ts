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
	});

	context("Unhappy paths", () => {
		it("should not allow users to do empty searches", () => {
			// Press enter without searching
			cy.get(".form-control").type("{enter}");

			// Check for alert
			cy.get(".alert > p")
				.should("be.visible")
				.contains("tried to search");
		});

		it("should not allow searches under 3 chars", () => {
			// Type 2 chars and press enter
			cy.get(".form-control").type("12{enter}");

			// Check for alert
			cy.get(".alert > p")
				.should("be.visible")
				.contains("3 characters long");
		});
	});
});
