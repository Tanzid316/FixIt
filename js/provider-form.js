
const providerForm = document.querySelector("#providerForm");
const providerFormStatus = document.querySelector("#providerFormStatus");

const STORAGE_KEY = "fixit-provider-applications";

function showStatus(englishMessage, banglaMessage) {
    const language = document.documentElement.lang;

    providerFormStatus.textContent = language === "bn"
        ? banglaMessage
        : englishMessage;
}

function getApplications() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) {
        return [];
    }

    const applications = JSON.parse(savedData);

    if (!Array.isArray(applications)) {
        throw new Error("Invalid application data");
    }

    return applications;
}

function createApplicationId() {
    return `FXP-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
}

if (providerForm && providerFormStatus) {

    providerForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!providerForm.checkValidity()) {
            providerForm.reportValidity();
            return;
        }

        const formData = new FormData(providerForm);

        const fullName = formData.get("providerName").trim();
        const email = formData.get("providerEmail").trim().toLowerCase();
        const phone = formData.get("providerPhone").trim();
        const service = formData.get("providerService");
        const location = formData.get("providerLocation").trim();
        const experience = formData.get("providerExperience");
        const description = formData.get("providerDescription").trim();

        if (fullName.length < 2 || description.length < 10) {
            showStatus(
                "Please provide valid information.",
                "সঠিক তথ্য প্রদান করুন।"
            );
            return;
        }

        try {

            const applications = getApplications();

            const duplicate = applications.some(
                application => application.email === email
            );

            if (duplicate) {
                showStatus(
                    "An application with this email already exists.",
                    "এই Email দিয়ে আগে থেকেই একটি আবেদন রয়েছে।"
                );
                return;
            }

            const application = {
                id: createApplicationId(),
                fullName: fullName,
                email: email,
                phone: phone,
                service: service,
                location: location,
                experience: experience,
                description: description,
                status: "pending",
                submittedAt: new Date().toISOString()
            };

            applications.push(application);

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(applications)
            );

            providerForm.reset();

            showStatus(
                `Your application was saved successfully. Reference ID: ${application.id}`,
                `আপনার আবেদন সফলভাবে সংরক্ষিত হয়েছে। Reference ID: ${application.id}`
            );

        } catch (error) {

            showStatus(
                "Unable to save your application. Please try again.",
                "আপনার আবেদন সংরক্ষণ করা যায়নি। আবার চেষ্টা করুন।"
            );

        }

    });

    providerForm.addEventListener("input", () => {
        providerFormStatus.textContent = "";
    });

    providerForm.addEventListener("change", () => {
        providerFormStatus.textContent = "";
    });

}
