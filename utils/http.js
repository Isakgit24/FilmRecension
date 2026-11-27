// Forward errors from async route handlers to Express error-handling middleware.
function asyncHandler(handler) {
    return (req, res, next) =>
        Promise.resolve(handler(req, res, next)).catch(next);
};

// Return a valid positive ID, or null if the value is invalid.
function positiveId(rawId) {
    if (typeof rawId !== 'string' || !/^[1-9]\d*$/.test(rawId)) return null;
    const id = Number(rawId);
    return Number.isSafeInteger(id) ? id : null;
};


// Validate required text fields and return trimmed values, or null if invalid.
function requiredText(body, fields) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) return null;

    const clean = {};
    for (const field of fields) {
        if (typeof body[field] !== 'string') return null;
        const value = body[field].trim();
        if (!value || value.length > 120) return null;
        clean[field] = value;
    }
    return clean;
};

module.exports = {
    asyncHandler,
    positiveId,
    requiredText
};