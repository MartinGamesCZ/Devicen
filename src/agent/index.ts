import Elysia from "elysia";
import { BonjourServer } from "./classes/BonjourServer";

const bonjour = new BonjourServer("Devicen", "devicen");
bonjour.start();

new Elysia().get("/", () => "Hello World").listen(3000);
