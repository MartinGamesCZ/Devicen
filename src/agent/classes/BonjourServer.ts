import Bonjour from "bonjour-service";

export class BonjourServer {
  #name: string;
  #type: string;
  #instance: Bonjour;

  constructor(name: string, type: string) {
    this.#name = name;
    this.#type = type;
    this.#instance = new Bonjour();
  }

  start() {
    this.#instance.publish({
      name: this.#name,
      type: this.#type,
      port: 3000,
    });
  }
}
