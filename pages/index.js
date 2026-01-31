import { useState, useEffect, useRef } from 'react';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [content, setContent] = useState('');
  const [language, setLanguage] = useState('text');
  const [pasteId, setPasteId] = useState('');
  const [viewingPaste, setViewingPaste] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState('');
  const errorTimer = useRef(null);

  useEffect(() => {
    return () => {
      if (errorTimer.current) clearTimeout(errorTimer.current);
    };
  }, []);

  function showError(msg) {
    setError(msg);
    if (errorTimer.current) clearTimeout(errorTimer.current);
    errorTimer.current = setTimeout(() => {
      setError('');
      errorTimer.current = null;
    }, 4000);
  }

  const handleCreatePaste = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch('/api/pastes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content, language }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create paste');
      }

      const paste = await response.json();
      setPasteId(paste.id);
      setContent('');
      alert(`Paste created! ID: ${paste.id}`);
    } catch (err) {
      showError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!viewingPaste) return;
    try {
      await navigator.clipboard.writeText(viewingPaste.content);
      setNotice('Copied paste content to clipboard');
      setTimeout(() => setNotice(''), 2500);
    } catch (err) {
      showError('Copy failed: ' + (err.message || String(err)));
    }
  };

  const handleViewPaste = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await fetch(`/api/pastes/${pasteId}`);

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Paste not found');
      }

      const paste = await response.json();
      setViewingPaste(paste);
    } catch (err) {
      showError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePaste = async () => {
    if (!window.confirm('Are you sure you want to delete this paste?')) return;

    setLoading(true);
    try {
      const response = await fetch(`/api/pastes/${viewingPaste.id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete paste');
      }

      setViewingPaste(null);
      setPasteId('');
      alert('Paste deleted');
    } catch (err) {
      showError(err.message || String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.brand}>
        <div className={styles.logo}>PB</div>
      </div>
      <h1>📋 Pastebin Lite</h1>
      <p className={styles.tagline}>Share code and text snippets instantly</p>
      <div className={styles.grid}>
        {/* Create Paste Section */}
        <div className={styles.card}>
          <h2>Create Paste</h2>
          <form onSubmit={handleCreatePaste}>
            <div className={styles.formGroup}>
              <label htmlFor="language">Language:</label>
              <select
                id="language"
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
              >
                <option value="text">Text</option>
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="html">HTML</option>
                <option value="css">CSS</option>
                <option value="json">JSON</option>
              </select>
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="content">Content:</label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste your content here..."
                rows="10"
              />
            </div>

            <button className={styles.primaryBtn} type="submit" disabled={loading || !content.trim()}>
              {loading ? 'Creating...' : 'Create Paste'}
            </button>
          </form>

          {pasteId && (
            <div className={styles.success}>
              ✓ Paste created! Share this ID: <strong>{pasteId}</strong>
            </div>
          )}
        </div>

        {/* View Paste Section */}
        <div className={styles.card}>
          <h2>View Paste</h2>
          <form onSubmit={handleViewPaste}>
            <div className={styles.formGroup}>
              <label htmlFor="pasteId">Paste ID:</label>
              <input
                id="pasteId"
                type="text"
                value={pasteId}
                onChange={(e) => setPasteId(e.target.value)}
                placeholder="Enter paste ID..."
              />
            </div>

            <button className={styles.primaryBtn} type="submit" disabled={loading || !pasteId.trim()}>
              {loading ? 'Loading...' : 'View Paste'}
            </button>
          </form>

          {viewingPaste && (
            <div className={styles.pasteView}>
              <div className={styles.pasteInfo}>
                <p><strong>ID:</strong> {viewingPaste.id}</p>
                <p><strong>Language:</strong> {viewingPaste.language}</p>
                <p><strong>Created:</strong> {new Date(viewingPaste.createdAt).toLocaleString()}</p>
              </div>
              <pre className={styles.pasteContent}>{viewingPaste.content}</pre>
              <div className={styles.rowBtns}>
                <button className={styles.copyBtn} onClick={handleCopy}>Copy</button>
                <button
                  className={styles.deleteBtn}
                  onClick={handleDeletePaste}
                  disabled={loading}
                >
                  Delete Paste
                </button>
              </div>
              {notice && <div className={styles.notice}>{notice}</div>}
            </div>
          )}
        </div>
      </div>

      <footer className={styles.footer}>Made with care • Pastebin Lite</footer>

      {error && (
        <div className={styles.error}>
          <span>Error: {error}</span>
          <button
            className={styles.closeBtn}
            onClick={() => {
              setError('');
              if (errorTimer.current) {
                clearTimeout(errorTimer.current);
                errorTimer.current = null;
              }
            }}
            aria-label="Dismiss error"
          >
            ×
          </button>
        </div>
      )}
    </div>
  );
}
