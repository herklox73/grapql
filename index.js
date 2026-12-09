import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { randomUUID } from "node:crypto"; 
import { type } from "node:os";

let productos = [
    {
        id: randomUUID(),
        nombre: "Mouse",
        precio: 25,
        stock: 30
    },
    {
        id: randomUUID(),
        nombre: "Mouse",
        precio: 25,
        stock: 30
    }
]

const typeDefs = `#graphql
    type Producto {
            id: ID!
            nombre: String!
            precio: Float!
            stock: Int!
    }
    input ProductoInput {
            nombre: String!
            precio: Float!
            stock: Int!
    }
    type Query {
        obtenerProductos: [Producto!]!
        obtenerProducto(id:ID!): Producto
    }
    type Mutation {
        crearProducto(datos: ProductoInput!) : Producto!
        actualizarProducto(id:ID!, datos:ProductoInput!) : Producto
        eliminarProducto(id:ID!) : Boolean!
    }
`;

const resolvers = {
    Query:{
        obtenerProductos: ()=>{
            return productos;
        },
        obtenerProducto:(_, {id})=>{
            return productos.find( p=>p.id === id );
        }
    },
    Mutation: {
        crearProducto: (_, {datos})=>{
            const nuevoProducto = {
                id: randomUUID(),
                ...datos
            }
            productos.push(nuevoProducto);
            return nuevoProducto;
        },
        actualizarProducto: (_,{id,datos}) =>{
            const indice = productos.findIndex(p=>p.id === id );
            if (indice === -1){
                return null;
            }
            productos[indice] = {
                ...productos[indice],
                ...datos
            };   
            return productos[indice];
        },
        eliminarProducto: (_,{id}) => {
            const logitudInicial = productos.length;
            productos = productos.filter(p=>p.id !== id);
            return productos.length < logitudInicial;
        }
    }
}


const server = new ApolloServer({
    typeDefs, resolvers
});

const {url} = await startStandaloneServer(server, {
    listen: {
        port: Number(process.env.PORT) || 4000
    }
})

console.log(`Servidor corriendo en ${url}`);