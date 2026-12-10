export function dotProduct(a, b) {
    return a.reduce((acc, _, i) => acc + a[i] * b[i], 0);
}

export function crossProduct3d(a, b) {
    return [
        a[1]*b[2] - a[2]*b[1],
        a[2]*b[0] - a[0]*b[2],
        a[0]*b[1] - a[1]*b[0],
    ];
}

export function determinant2d(m) {
    const [
        [a, b],
        [c, d],
    ] = m;
    return a*d - b*c;
}

export function determinant3d(m) {
    const [
        [a, b, c],
        [d, e, f],
        [g, h, i],
    ] = m;
    return a*(e*i-f*h) - b*(d*i-f*g) + c*(d*h-e*g);
}

export function invert3d(m) {
    const [
        [a, b, c],
        [d, e, f],
        [g, h, i],
    ] = m;
    const det = determinant3d(m);
    if (det === 0) {
        throw new Error('uninvertible matrix');
    }
    const z = 1 / det;
    return [
        [z*(e*i-f*h), z*(c*h-b*i), z*(b*f-c*e)],
        [z*(f*g-d*i), z*(a*i-c*g), z*(c*d-a*f)],
        [z*(d*h-e*g), z*(b*g-a*h), z*(a*e-b*d)],
    ];
}
