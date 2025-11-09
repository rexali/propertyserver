import {PropertyType, Terms } from "../types/types";

export function searchFilterHelper(terms: Terms, properties: Array<PropertyType>) {

    if (terms.location) {
        properties.filter((hotel) => hotel.location === terms.location);
    }
    if (terms.type) {
        properties.filter(hotel => hotel.type === terms.type);
    }

    return properties;
}