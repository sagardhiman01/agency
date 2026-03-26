const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLeadInput(body, allowedServices = []) {
    const name = String(body?.name || "").trim();
    const email = String(body?.email || "").trim();
    const service = String(body?.service || "").trim();
    const project = String(body?.project || "").trim();

    if (!name || !email || !service || !project) {
        return {
            ok: false,
            message: "All fields are required."
        };
    }

    if (!emailPattern.test(email)) {
        return {
            ok: false,
            message: "Enter a valid email address."
        };
    }

    if (allowedServices.length > 0 && !allowedServices.includes(service)) {
        return {
            ok: false,
            message: "Selected service is not available."
        };
    }

    return {
        ok: true,
        value: {
            name,
            email,
            service,
            project
        }
    };
}
