import { IconClose } from '../icons/Icons';

function PostModal({ activePost, onClose }) {
  if (!activePost) {
    return null;
  }

  return (
    <div className="post-modal" role="presentation">
      <button type="button" className="post-modal__backdrop" onClick={onClose} aria-label="Close post details" />
      <div className="post-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="post-modal-title">
        <button type="button" className="post-modal__icon-close" onClick={onClose} aria-label="Close popup">
          <IconClose />
        </button>
        <span className="post-modal__tag">{activePost.tags}</span>
        <h2 id="post-modal-title" className="post-modal__title">
          {activePost.title}
        </h2>
        <div className="post-card__content">
          <div className="post-card__meta">
            <p>{activePost.autor} </p>
            <span>{activePost.date}</span>
            <span>{activePost.views} views</span>
          </div>
         
        </div>
      
        <img
          className="post-modal__image"
          src={activePost.img}
          srcSet={`${activePost.img} 1x, ${activePost.img_2x} 2x`}
          alt={activePost.title}
        />
        <p className="post-modal__text">{activePost.text}</p>
        <button type="button" className="post-modal__button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
}

export default PostModal;
