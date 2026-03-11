export function buildWhereContains<T>(filters: any) {
    const where: any = {};

    Object.entries(filters).forEach(([key, value]) => {
        if (value) {
            where[key] = {
                contains: value,
                mode: 'insensitive',
            };
        }
    });

    return where;
}
