import { Link } from 'react-router-dom';
import Arrow from '../HomeLanding/Arrow';
import FavoriteButton from './FavoriteButton';
import './TemplateCard.css';
import { packageName, packagePriceText } from '../../config/invitationPackages';
import '../Catalog/PackageCollection.css';

export default function TemplateCard({
  template,
  pricing,
  onCompare,
  compared = false,
  compareDisabled = false,
}) {
  const selectedPackage = pricing?.packages.find(
    (item) => item.id === template.packageId,
  );
  return (
    <div className="template-card-item">
      <Link to={`/t/${template.id}`} className="invite-template">
        <div
          className="invite-template-art"
          style={{ backgroundColor: template.palette?.[0] }}
        >
          <img
            src={template.img}
            alt={`Preview ${template.name}`}
            loading="lazy"
            decoding="async"
            width="420"
            height="840"
          />
        </div>
        <div className="invite-template-caption">
          <div>
            <div className="template-card-package-row">
              <span
                className={`template-package template-package--${template.packageId}`}
              >
                {packageName(template.packageId)}
              </span>
              <span className="template-card-price">
                {packagePriceText(
                  selectedPackage || { id: template.packageId },
                  pricing,
                )}
              </span>
            </div>
            <h3>{template.name}</h3>
            <span className="template-card-category">{template.category}</span>
            {template.palette && (
              <div className="template-palette" aria-label="Palet warna tema">
                {template.palette.map((color) => (
                  <span key={color} style={{ backgroundColor: color }} />
                ))}
              </div>
            )}
            <p>
              {template.description || 'Desain pilihan untuk momen istimewamu.'}
            </p>
            <span className="template-card-demo">
              Lihat demo <Arrow />
            </span>
          </div>
        </div>
      </Link>
      <div className="template-card-actions">
        <FavoriteButton template={template} />
        <Link className="template-edit-link" to={`/edit/${template.id}`}>
          Coba edit <span aria-hidden="true">↗</span>
        </Link>
        {onCompare && (
          <button
            type="button"
            className="template-compare-button"
            aria-label={`Bandingkan ${template.name}`}
            aria-pressed={compared}
            disabled={compareDisabled}
            onClick={() => onCompare(template.id)}
          >
            <span aria-hidden="true">{compared ? '✓' : '⇄'}</span>
            {compared ? 'Dipilih' : 'Bandingkan'}
          </button>
        )}
      </div>
    </div>
  );
}
