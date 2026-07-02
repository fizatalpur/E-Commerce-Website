import IonIcon from '../IonIcon';
import { useHomeUIContext } from '../../context/HomeUIContext';

export default function NewsletterModal() {
  const { modalClosed, closeModal } = useHomeUIContext();

  if (modalClosed) return null;

  return (
    <div className="modal">
      <div
        className="modal-close-overlay"
        onClick={closeModal}
        onKeyDown={(e) => e.key === 'Enter' && closeModal()}
        role="button"
        tabIndex={0}
        aria-label="Close modal"
      />

      <div className="modal-content">
        <button type="button" className="modal-close-btn" onClick={closeModal}>
          <IonIcon name="close-outline" />
        </button>

        <div className="newsletter-img">
          <img
            src="/assets/images/newsletter (2).png"
            alt="subscribe newsletter"
            width="400"
            height="400"
          />
        </div>

        <div className="newsletter">
          <form action="#" onSubmit={(e) => e.preventDefault()}>
            <div className="newsletter-header">
              <h3 className="newsletter-title">Subscribe SindhMart.</h3>
              <p className="newsletter-desc">
                Subscribe the <b>SindhMart</b> to get latest products and discount update.
              </p>
            </div>

            <input
              type="email"
              name="email"
              className="email-field"
              placeholder="Email Address"
              required
            />

            <button type="submit" className="btn-newsletter">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
