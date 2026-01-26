describe("Create Account Form", () => {
  it("shows a visible form with required, labeled inputs and submit button", () => {
    cy.visit("http://localhost:8000");

    // Email field
    cy.get('label')
      .contains("Email")
      .find('input[name="email"]')
      .should("be.visible")
      .and("have.attr", "required");

    // Password field
    cy.get('label')
      .contains("Password")
      .find('input[name="password"]')
      .should("be.visible")
      .and("have.attr", "required");

    // Submit button
    cy.get('button[type="submit"]')
      .should("be.visible")
      .and("contain.text", "Create Account");

      it("shows an error message when submitting a duplicate email", () => {
  cy.visit("http://localhost:8000");

  cy.get('input[name="email"]').type("duplicate@test.com");
  cy.get('input[name="password"]').type("password123");

  cy.get("form").submit();

  cy.contains("already exists")
    .should("be.visible")
    .and("have.css", "color", "rgb(255, 0, 0)");
});

  });
});
