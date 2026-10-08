# AutoShop 🚘

Aplicación web de concesionario de vehículos desarrollada con **Streamlit** y Python.

## Descripción

AutoShop permite gestionar un catálogo de autos (nuevos y usados), ver detalles de componentes, administrar el inventario y gestionar perfiles de usuarios. Ideal como proyecto de aprendizaje de Streamlit y lógica de negocio orientada a objetos.

## Características

- Catálogo de vehículos (nuevos y usados)
- Detalle de componentes y especificaciones
- Panel de administración
- Gestión de perfiles de usuario
- Interfaz amigable con Streamlit

## Tecnologías

- Python 3
- Streamlit
- Programación orientada a objetos (clases de autos, concesionario, etc.)

## Estructura del proyecto

```
Inicio.py              # Página de inicio / bienvenida
admin.py               # Panel de administración
autos.py               # Lógica de vehículos
clases.py              # Definición de clases
componentes_detalles.py # Detalles de componentes
concesionario.py       # Lógica del concesionario
perfil.py              # Gestión de perfiles
```

## Cómo ejecutarlo

```bash
# Crear entorno virtual (recomendado)
python -m venv .venv
source .venv/bin/activate   # Linux/Mac
# .venv\Scripts\activate    # Windows

# Instalar dependencias
pip install streamlit

# Ejecutar la aplicación
streamlit run Inicio.py
```

## Autor

Daniel Rueda — [GitHub](https://github.com/dsrueda3691)
