/* eslint-disable react/prop-types */
import privacyPolicyData from "../../assets/data/privacy_policy.json";
import { Button } from "../../components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";

const PrivacyPolicy = ({ open, onClose }) => {
  const { privacyPolicy } = privacyPolicyData;

  return (
    <Dialog
      onOpenChange={(isOpen) => !isOpen && onClose()}
      open={open}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Privacy Policy</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <div className="text-sm leading-7 text-slate-300">
            <p className="mb-5 font-medium text-slate-400">
              Last updated: {privacyPolicy.lastUpdated}
            </p>
            <h3 className="mb-3 text-lg font-semibold text-slate-100">
              {privacyPolicy.title}
            </h3>
            <p className="mb-6">{privacyPolicy.description}</p>

            {privacyPolicy.sections.map((section, index) => (
              <section className="mb-6" key={section.title || index}>
                <h4 className="mb-2 text-sm font-semibold text-violet-200">
                  {section.title}
                </h4>
                {Array.isArray(section.content) ? (
                  section.content.map((text, textIndex) => (
                    <p className="mb-2" key={textIndex}>
                      {text}
                    </p>
                  ))
                ) : (
                  <p className="mb-2">{section.content}</p>
                )}
                {section.contactInfo?.email && (
                  <p className="mb-2">
                    Contact us by email:{" "}
                    <a
                      className="font-medium text-violet-200 underline underline-offset-4"
                      href={`mailto:${section.contactInfo.email.href}`}
                    >
                      {section.contactInfo.email.href}
                    </a>
                  </p>
                )}
              </section>
            ))}
          </div>
        </DialogBody>
        <DialogFooter>
          <div className="flex justify-end">
            <Button
              className="h-10 rounded-lg bg-violet-300 px-5 text-sm font-semibold text-[#17122c] hover:bg-violet-200"
              onClick={onClose}
              type="button"
            >
              Close
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default PrivacyPolicy;
