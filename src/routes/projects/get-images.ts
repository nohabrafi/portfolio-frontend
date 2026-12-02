const imageUrls = import.meta.glob('/src/assets/my_projects/**/*.{png,jpg,jpeg}', {
    eager: true,
    query: '?url',
    import: 'default',
}) as Record<string, string>;

export const getImage = (path: string) => imageUrls['/src/assets' + path];