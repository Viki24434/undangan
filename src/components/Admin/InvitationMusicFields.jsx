import {
  defaultInvitationTrack,
  invitationMusicGroups,
  libraryTrack,
} from '../../config/invitationMusic';

export default function InvitationMusicFields({ data, disabled, onChange }) {
  const defaultTrack = defaultInvitationTrack(data);
  const savedUrl = data.musicUrl || '';
  const selectedTrack = libraryTrack(savedUrl);
  const customUrl = selectedTrack ? '' : savedUrl;
  const previewUrl = savedUrl || defaultTrack.src;

  return (
    <section className="admin-form-section">
      <h2>Musik undangan</h2>
      <div className="admin-field-grid">
        <label>
          Musik latar
          <select
            disabled={disabled}
            value={data.musicEnabled === false ? 'off' : 'on'}
            onChange={(event) =>
              onChange('musicEnabled', event.target.value === 'on')
            }
          >
            <option value="on">Aktif</option>
            <option value="off">Nonaktif</option>
          </select>
        </label>
        <label>
          Pilihan lagu
          <select
            disabled={disabled}
            value={customUrl ? 'custom' : savedUrl}
            onChange={(event) => onChange('musicUrl', event.target.value)}
          >
            <option value="">Bawaan tema · {defaultTrack.title}</option>
            {customUrl && (
              <option value="custom" disabled>
                URL audio sendiri
              </option>
            )}
            {invitationMusicGroups.map(({ name, tracks }) => (
              <optgroup key={name} label={name}>
                {tracks.map(({ src, title }) => (
                  <option key={src} value={src}>
                    {title}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </label>
        <label>
          URL audio sendiri (opsional)
          <input
            type="url"
            disabled={disabled}
            value={customUrl}
            placeholder="https://contoh.com/musik.mp3"
            onChange={(event) => onChange('musicUrl', event.target.value)}
          />
          <small>Gunakan tautan langsung ke file audio.</small>
        </label>
        {data.musicEnabled !== false && (
          <div className="admin-music-preview">
            <span>Dengarkan musik</span>
            <audio
              key={previewUrl}
              aria-label="Dengarkan musik undangan"
              controls
              preload="none"
              src={previewUrl}
            />
          </div>
        )}
      </div>
    </section>
  );
}
