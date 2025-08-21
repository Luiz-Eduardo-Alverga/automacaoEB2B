class FavoritesPage {
  productCardByName(name) {
    return cy.contains('a', name, { timeout: 20000 })
      .scrollIntoView()
      .parents('[class*="bg-white rounded-lg shadow-sm"]');
  }

  toggle(name) {
    this.productCardByName(name)
      .find('button')
      .first()
      .click({ force: true });
  }
}

export default new FavoritesPage();
