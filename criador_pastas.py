import os

# Nome do projeto
nome_projeto = input("Digite o nome do projeto: ")

# Estrutura de diretórios
pastas = [
    f"{nome_projeto}/Assets/css/imgs",
    f"{nome_projeto}/Assets/imgs",
    f"{nome_projeto}/paginas",
]

# Cria as pastas
for pasta in pastas:
    os.makedirs(pasta, exist_ok=True)

print(f"\n✅ Projeto '{nome_projeto}' criado com sucesso!")

print(f"""
📦 {nome_projeto}
┣ 📂Assets
┃ ┣ 📂css
┃ ┃ ┗ 📂imgs
┃ ┗ 📂imgs
┗ 📂paginas
""")