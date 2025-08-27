const request = require("supertest");
const server = require("../index");

describe("Operaciones CRUD de cafes", () => {
    it("RUTA GET: Deberia devolver status code 200", async () => {
        const res = await request(server).get("/cafes");
        expect(res.status).toBe(200);
    });
    it("RUTA DELETE: Deberia devolver status code 404 al eliminar cafe con id inexistente", async () => {
        const res = await request(server)
        .delete("/cafes/999")
        .set("Authorization", "Bearer testtoken");
        expect(res.status).toBe(404);
    });
    it("RUTA POST: Deberia agregar cafe y devolver status code 201", async () => {
        const res = await request(server)
        .post("/cafes")
        .set("Authorization", "Bearer testtoken")
        .send({
            nombre: "Cafe Test",
            id: 5
        });
        expect(res.status).toBe(201);
    });
    it("RUTA PUT: Deberia devolver status code 400 si se intenta actualizar un café enviando un id en los parámetros que sea diferente al id dentro del payload", async () => {
        const res = await request(server)
        .put("/cafes/999")
        .send({
            id: 5,
            nombre: "Cafe Actualizado"
        });
        expect(res.status).toBe(400);
    });
});
