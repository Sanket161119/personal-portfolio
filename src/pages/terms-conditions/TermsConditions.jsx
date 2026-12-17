/* eslint-disable react/prop-types */
import termsConditionsData from "../../assets/data/terms-conditions.json";
import { Button } from "../../components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../components/ui/dialog";

const TermsConditions = ({ open, onClose }) => {
  const { termsAndConditions } = termsConditionsData;

  return (
    <Dialog
      onOpenChange={(isOpen) => !isOpen && onClose()}
      open={open}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Terms and Conditions</DialogTitle>
        </DialogHeader>
        <DialogBody>
          <div className="text-sm leading-7 text-slate-300">
            <p className="mb-5 font-medium text-slate-400">
              Last updated: {termsAndConditions.lastUpdated}
            </p>
            <h3 className="mb-3 text-lg font-semibold text-slate-100">
              {termsAndConditions.welcomeMessage}
            </h3>
            <p className="mb-6">{termsAndConditions.introduction}</p>

            {termsAndConditions.sections.map((section, index) => (
              <section className="mb-6" key={section.title || index}>
                <h4 className="mb-2 text-sm font-semibold text-violet-200">
                  {section.title}
                </h4>
                {section.content.map((text, textIndex) => (
                  <p className="mb-3" key={textIndex}>
                    {typeof text === "string" ? (
                      text
                    ) : text.link ? (
                      <>
                        {text.content?.[0]}
                        <a
                          className="font-medium text-violet-200 underline underline-offset-4"
                          href={text.link.href}
                        >
                          {text.link.text}
                        </a>
                      </>
                    ) : null}
                  </p>
                ))}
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

export default TermsConditions;
