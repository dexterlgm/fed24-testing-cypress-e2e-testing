describe("Movie Search", () => {
	beforeEach(() => {
		cy.visit("/");

		cy.get(".form-control").should("be.visible");
	});

	context("Happy paths", () => {
		it.skip("should show a loading spinner while searching", () => {});

		it.skip("should search for 'The Matrix' and get x amount results", () => {});

		it.skip("should search and click on a result, new page shows the correct movie", () => {});
	});

	context("Unhappy paths", () => {
		it.skip("should not allow users to do empty searches", () => {});

		it.skip("should not allow searches under 3 chars", () => {});
	});
});
