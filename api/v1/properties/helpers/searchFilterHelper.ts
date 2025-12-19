import { PropertyType, Terms } from "../types/types";

export function searchFilterHelper(terms: Terms, propertys: Array<any>) {

    let properties: Array<any> = [...propertys];


    if (terms?.location) {
        const regexp = new RegExp(terms?.location || '', 'i')
        properties = properties.filter((property) => regexp.test(property?.location || ''))       
    }

    if (terms?.state) {

        properties = properties.filter((property) => property.state.toLowerCase() === terms.state?.toLowerCase());

    }

    if (terms?.localGovt) {

        properties = properties.filter((property) => property.localGovt.toLowerCase() === terms.localGovt?.toLowerCase());

    }

    if (terms?.propertyType) {

        properties = properties.filter(property => property.type.toLowerCase() === terms.propertyType?.toLowerCase());

    }
    if (Number(terms?.bedrooms)) {

        properties = properties.filter(property => Number(terms?.bedrooms) >= property.bedrooms);

    }
    if (Number(terms.bathrooms)) {

        properties = properties.filter(property => Number(terms.bathrooms) || 0 >= property.bathrooms);

    }

    if (Number(terms?.minPrice) >= 0 && Number(terms?.maxPrice)) {

        properties = properties.filter(property => property.price >= (Number(terms?.minPrice) || 0) && property.price <= (Number(terms?.maxPrice) || 10000000));

    }

    if (terms?.sortBy) {
        if (terms.sortBy === 'newest') {
            properties = properties.sort((a: any, b: any) => a.createdAt?.getTime() - b.createdAt?.getTime());
        }

        if (terms.sortBy === 'oldest') {
            properties = properties.sort((a: any, b: any) => b.createdAt?.getTime() - a.createdAt?.getTime());
        }

        if (terms.sortBy === 'price-high') {
            properties = properties.sort((a: any, b: any) => b.price - a.price);
        }

        if (terms.sortBy === 'price-low') {
            properties = properties.sort((a: any, b: any) => a.price - b.price);
        }

    }

    return properties;
}