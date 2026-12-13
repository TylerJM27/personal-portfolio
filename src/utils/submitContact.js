// Sends a contact form message through Web3Forms. Resolves to true if it was
// accepted and false otherwise. The access key is meant to be public: it only
// allows sending messages to the inbox it was created for.
export const submitContact = async ({
    name,
    email,
    subject,
    message,
    botcheck,
}) => {
    const accessKey = process.env.REACT_APP_WEB3FORMS_KEY;

    if (!accessKey) {
        console.error("REACT_APP_WEB3FORMS_KEY is not set");
        return false;
    }

    try {
        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json",
            },
            body: JSON.stringify({
                access_key: accessKey,
                name,
                email,
                subject,
                message,
                botcheck,
            }),
        });
        const reply = await response.json();

        if (!response.ok || !reply.success) {
            console.error("Contact form error:", reply.message);
            return false;
        }
        return true;
    } catch (error) {
        console.error("Contact form error:", error);
        return false;
    }
};
