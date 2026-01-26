export default {
    name: 'listing',
    title: 'Property Listing',
    type: 'document',
    fields: [
        {
            name: 'title',
            title: 'Property Title',
            type: 'string',
        },
        {
            name: 'slug',
            title: 'Slug',
            type: 'slug',
            options: {
                source: 'title',
                maxLength: 96,
            },
        },
        {
            name: 'price',
            title: 'Price (GHS)',
            type: 'number',
        },
        {
            name: 'type',
            title: 'Type',
            type: 'string',
            options: {
                list: [
                    { title: 'For Rent', value: 'rent' },
                    { title: 'For Lease', value: 'lease' },
                    { title: 'For Sale', value: 'sale' },
                ],
            },
        },
        {
            name: 'location',
            title: 'Location (Area in Ho)',
            type: 'string',
        },
        {
            name: 'bedrooms',
            title: 'Bedrooms',
            type: 'number',
        },
        {
            name: 'bathrooms',
            title: 'Bathrooms',
            type: 'number',
        },
        {
            name: 'mainImage',
            title: 'Main Property Image',
            type: 'image',
            options: {
                hotspot: true,
            },
        },
        {
            name: 'images',
            title: 'Gallery Images',
            type: 'array',
            of: [{ type: 'image' }],
        },
        {
            name: 'description',
            title: 'Description',
            type: 'text',
        },
        {
            name: 'features',
            title: 'Features',
            type: 'array',
            of: [{ type: 'string' }],
        },
        {
            name: 'isFeatured',
            title: 'Featured Property',
            type: 'boolean',
        },
    ],
}
