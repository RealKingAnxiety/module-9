describe("Create Account Form", () => {
  it("shows email and password fields", () => {
    cy.visit("http://localhost:8000");

    cy.get('input[name="email"]').should("be.visible").and("have.attr", "required");
    cy.get('input[name="password"]').should("be.visible").and("have.attr", "required");
  });

  it("shows success or error message on submit", () => {
    cy.visit("http://localhost:8000");

    cy.get('input[name="email"]').type("test@example.com");
    cy.get('input[name="password"]').type("password123");

    cy.get("form").submit();

    cy.contains(/Success|Error/).should("be.visible");
  });
});
