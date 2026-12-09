
const providerForm = document.querySelector("#providerForm");
const providerFormStatus = document.querySelector("#providerFormStatus");

if (providerForm && providerFormStatus) {

    providerForm.addEventListener("submit", (event) => {

        event.preventDefault();

        if (!providerForm.checkValidity()) {
            providerForm.reportValidity();
            return;
        }

        const currentLanguage = document.documentElement.lang;

        providerFormStatus.textContent = currentLanguage === "bn"
            ? "ফর্মের সব তথ্য সঠিকভাবে পূরণ হয়েছে। তবে এটি Demo Form, তাই কোনো তথ্য পাঠানো বা সংরক্ষণ করা হয়নি।"
            : "All form fields are valid. This is a demo form, so no information has been submitted or stored.";

    });

    providerForm.addEventListener("input", () => {
        providerFormStatus.textContent = "";
    });

}
