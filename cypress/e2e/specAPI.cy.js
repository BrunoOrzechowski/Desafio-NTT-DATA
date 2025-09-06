describe('Login - Inválido', () => {
  it('Não deve realizar login com senha incorreta', () => {
    cy.request({
      method: 'POST',
      url: 'https://serverest.dev/login',
      failOnStatusCode: false, // não falhar com status != 2xx
      body: {
        email: 'bruno.orze@gmail.com',
        password: '999999'
      }
    }).then((res) => {
      expect(res.status).to.eq(401)
      expect(res.body.message).to.eq('Email e/ou senha inválidos')
    })
  })
})


describe('Login Válido', () => {
  it('Deve realizar login e retornar token', () => {
    cy.request('POST', 'https://serverest.dev/login', {
      email: 'bruno.orze@gmail.com',
      password: '97417456'
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('authorization')
    })
  })
})

describe('Produtos - API', () => {
  it('Deve listar produtos cadastrados', () => {
    cy.request('GET', 'https://serverest.dev/produtos').then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body.quantidade).to.be.greaterThan(0)
      expect(res.body.produtos[0]).to.have.property('nome')
    })
  })
})

describe('Produtos - API', () => {
  it('Deve exibir a quantidade de produtos com valor maior que 1000 reais', () => {
    cy.request('GET', 'https://serverest.dev/produtos').then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body).to.have.property('produtos')

            const produtosCaros = res.body.produtos.filter(p => p.preco > 1000)

            cy.log(`Quantidade de produtos acima de R$1000: ${produtosCaros.length}`)
    })
  })
})