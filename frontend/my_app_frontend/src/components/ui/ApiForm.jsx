import React, { useState, useEffect } from 'react';

const RingbaRTBFetcher = () => {
  const [bidData, setBidData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    CID: '',
    zipcode: '',
    sipOk: false,
    // Add other optional parameters as needed
  });

const targetUrl = `https://rtb.ringba.com/v1/production/a4174535b958493b954a95e47658a95c.json`;

  const fetchBid = async () => {
    if (!formData.CID || !formData.zipcode) {
      setError('CID and zipcode are required parameters');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      // Build query parameters
      const params = new URLSearchParams();
      params.append('CID', formData.CID);
      params.append('zipcode', formData.zipcode);
      
      if (formData.sipOk) {
        params.append('sipOk', 'yes');
      }

      const url = `${targetUrl}?${params.toString()}`;
      
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      setBidData(data);
    } catch (err) {
      setError(`Failed to fetch bid: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    fetchBid();
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <h2>Ringba RTB Bid Fetcher</h2>
      
      <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
        <div style={{ marginBottom: '15px' }}>
          <label>
            <strong>CID (Required):</strong>
            <input
              type="text"
              name="CID"
              value={formData.CID}
              onChange={handleInputChange}
              placeholder="e.g., 15557779999"
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              required
            />
          </label>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>
            <strong>Zipcode (Required):</strong>
            <input
              type="text"
              name="zipcode"
              value={formData.zipcode}
              onChange={handleInputChange}
              placeholder="e.g., 12345"
              style={{ width: '100%', padding: '8px', marginTop: '5px' }}
              required
            />
          </label>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>
            <input
              type="checkbox"
              name="sipOk"
              checked={formData.sipOk}
              onChange={handleInputChange}
            />
            <span style={{ marginLeft: '8px' }}>
              Use SIP address (sipOk=yes) - No phone number will be returned
            </span>
          </label>
        </div>

        <button 
          type="submit" 
          disabled={loading || !formData.CID || !formData.zipcode}
          style={{
            padding: '10px 20px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {loading ? 'Fetching Bid...' : 'Get Bid'}
        </button>
      </form>

      {error && (
        <div style={{ 
          padding: '10px', 
          backgroundColor: '#f8d7da', 
          color: '#721c24', 
          borderRadius: '4px',
          marginBottom: '20px' 
        }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {bidData && (
        <div style={{ 
          padding: '15px', 
          backgroundColor: '#d4edda', 
          color: '#155724', 
          borderRadius: '4px' 
        }}>
          <h3>Bid Response:</h3>
          <pre style={{ 
            backgroundColor: '#f8f9fa', 
            padding: '10px', 
            borderRadius: '4px',
            overflow: 'auto'
          }}>
            {JSON.stringify(bidData, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
};

export default RingbaRTBFetcher;
