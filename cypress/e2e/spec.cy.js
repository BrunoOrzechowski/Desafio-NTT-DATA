describe('Testes de WEB', () => {

  it('Cadastro de Usuário', () => {
    cy.visit('https://front.serverest.dev/login')
    cy.get('[data-testid="cadastrar"]').click()
    cy.get('[data-testid="nome"]').type('Bruno45785455')
    cy.get('[data-testid="email"]').type('bruno@gmail.com')
    cy.get('[data-testid="password"]').type('12345678')
    cy.get('[data-testid="cadastrar"]').click()
    cy.get('.alert-link').contains('Cadastro realizado com sucesso')

  })    
  
  it('Login com Sucesso', () => {
    cy.visit('https://front.serverest.dev/login')
    cy.get('[data-testid="email"]').type('bruno.orze@gmail.com')
    cy.get('[data-testid="senha"]').type('97417456')
    cy.get('[data-testid="entrar"]').click();
  })     
  
  it('Login com Falha', () => {
    cy.visit('https://front.serverest.dev/login')
    cy.get('[data-testid="email"]').type('bruno.orze@gmail.com')
    cy.get('[data-testid="senha"]').type('999999')
    cy.get('[data-testid="entrar"]').click()
    cy.get('.alert > :nth-child(2)').contains('Email e/ou senha inválidos')
  })

   it('Cadastro Produto', () => {
    cy.visit('https://front.serverest.dev/login')
    cy.get('[data-testid="email"]').type('bruno.orze@gmail.com')
    cy.get('[data-testid="senha"]').type('97417456')
    cy.get('[data-testid="entrar"]').click();
    cy.get('[data-testid="cadastrarProdutos"]').click()
    cy.get('[data-testid="nome"]').type('Tênis Nike Azul 4587845')
    cy.get('[data-testid="preco"]').type('600')
    cy.get('[data-testid="descricao"]').type('Tênis Nike Air Max')
    cy.get('[data-testid="quantity"]').type('1')
    cy.get('[data-testid="cadastarProdutos"]').click()
    cy.get('h1').contains('Lista dos Produtos')

   })  

   it('Listar  Quantidade de Produtos', () => {
    cy.visit('https://front.serverest.dev/login')
    cy.get('[data-testid="email"]').type('bruno.orze@gmail.com')
    cy.get('[data-testid="senha"]').type('97417456')
    cy.get('[data-testid="entrar"]').click()
    cy.get('[data-testid="listar-produtos"]').click()
    cy.get('thead > tr > :nth-child(4)').should('have.text', 'Quantidade')
  
    
  })   

  })
  
