export const Routes = {
    cart(status = 'EmOrcamento') {
      return `**/api/orders?**orderStatus=${status}**`;
    },
    addItem: '**/api/orders/**/items',
    products: '**/api/products**',
    favAdd:   '**/api/customers/**/favorites',        
    favRemove:'**/api/customers/**/favorites/**'
  };
  