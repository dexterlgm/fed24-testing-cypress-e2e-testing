describe("Movie Search", () => {
	beforeEach(() => {
		cy.visit("/");

		// Make sure page has loaded
		cy.get(".form-control").should("be.visible");
	});

	context("Happy paths", () => {
		it.skip("should show a loading spinner while searching", () => {});

		it.skip("should search for 'The Matrix' and get x amount results", () => {});

		it.skip("should search and click on a result, new page shows the correct movie", () => {});
	});

	context("Unhappy paths", () => {
		it("should not allow users to do empty searches", () => {
			cy.get(".form-control").type("{enter}");

			// Check for alert
			cy.get(".alert > p")
				.should("be.visible")
				.contains("tried to search");
		});

		it.skip("should not allow searches under 3 chars", () => {});
	});
});
