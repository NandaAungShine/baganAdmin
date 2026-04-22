import React, { useState, useEffect } from 'react';
import Header from './Header';

function Shareholder() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark';
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedShareholderId, setSelectedShareholderId] = useState(null);
  const [selectedShareholderForEdit, setSelectedShareholderForEdit] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAllDropdown, setShowAllDropdown] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterKycStatus, setFilterKycStatus] = useState('all');
  const [filterShareClass, setFilterShareClass] = useState('all');
  const [filterDateRange, setFilterDateRange] = useState('all'); // Date range filter for stats and table
  const [images, setImages] = useState([]);
  const [pendingAction, setPendingAction] = useState(null);
  const [pendingShareholderId, setPendingShareholderId] = useState(null);
  const [passwordInput, setPasswordInput] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const ADMIN_PASSWORD = 'admin123';

  // Sample Data
  const [shareholders, setShareholders] = useState([
    {
      id: 1,
      fullName: 'U Aung Ko Lin',
      email: 'aung.kol@example.com',
      phone: '09-123456789',
      address: 'No. 123, 45th Street, Yangon',
      nrc: '12/ABAN(N)123456',
      dateOfBirth: '1975-05-15',
      shareClass: 'Common',
      shareQuantity: 5000,
      sharePrice: 10000,
      totalInvestment: 50000000,
      kycStatus: 'Verified',
      status: 'Approved',
      approvalDate: '2024-01-15',
      joinedDate: '2024-01-10',
      nomineeName: 'Daw Mya Mya',
      nomineeRelationship: 'Spouse',
      nomineePhone: '09-987654321',
      bankAccountName: 'Aung Ko Lin',
      bankName: 'KBZ Bank',
      bankAccountNumber: '123456789012',
      taxId: 'TAX123456789',
      notes: 'Approved after KYC verification',
      images: ['👤', '👤', '👤'],
      dividendEarned: 2500000,
      lastDividendDate: '2024-03-15'
    },
    {
      id: 2,
      fullName: 'Daw Su Su Hlaing',
      email: 'su.hlaing@example.com',
      phone: '09-987654321',
      address: 'No. 45, 20th Street, Mandalay',
      nrc: '12/ABAN(N)789012',
      dateOfBirth: '1980-08-22',
      shareClass: 'Preferred',
      shareQuantity: 3000,
      sharePrice: 10000,
      totalInvestment: 30000000,
      kycStatus: 'Verified',
      status: 'Approved',
      approvalDate: '2024-01-20',
      joinedDate: '2024-01-15',
      nomineeName: 'U Myo Myo',
      nomineeRelationship: 'Spouse',
      nomineePhone: '09-123456788',
      bankAccountName: 'Su Su Hlaing',
      bankName: 'AYA Bank',
      bankAccountNumber: '987654321098',
      taxId: 'TAX987654321',
      notes: '',
      images: ['👩', '👩', '👩'],
      dividendEarned: 1800000,
      lastDividendDate: '2024-03-15'
    },
    {
      id: 3,
      fullName: 'U Min Thu Wun',
      email: 'min.thu@example.com',
      phone: '09-456789123',
      address: 'No. 78, Main Road, Bagan',
      nrc: '12/ABAN(N)345678',
      dateOfBirth: '1985-11-10',
      shareClass: 'Common',
      shareQuantity: 2000,
      sharePrice: 10000,
      totalInvestment: 20000000,
      kycStatus: 'Pending',
      status: 'Pending',
      approvalDate: null,
      joinedDate: '2024-02-01',
      nomineeName: 'Daw Hla Hla',
      nomineeRelationship: 'Sister',
      nomineePhone: '09-456789122',
      bankAccountName: 'Min Thu Wun',
      bankName: 'CB Bank',
      bankAccountNumber: '456789123456',
      taxId: 'TAX456789123',
      notes: 'Awaiting KYC verification',
      images: ['🧑', '🧑', '🧑'],
      dividendEarned: 0,
      lastDividendDate: null
    },
    {
      id: 4,
      fullName: 'Daw Thida Win',
      email: 'thida.win@example.com',
      phone: '09-234567890',
      address: 'No. 234, 8th Quarter, Naypyidaw',
      nrc: '12/ABAN(N)901234',
      dateOfBirth: '1990-03-18',
      shareClass: 'Common',
      shareQuantity: 1000,
      sharePrice: 10000,
      totalInvestment: 10000000,
      kycStatus: 'Rejected',
      status: 'Rejected',
      approvalDate: null,
      joinedDate: '2024-02-15',
      nomineeName: 'U Aung Aung',
      nomineeRelationship: 'Brother',
      nomineePhone: '09-234567889',
      bankAccountName: 'Thida Win',
      bankName: 'UAB Bank',
      bankAccountNumber: '234567890123',
      taxId: 'TAX234567890',
      notes: 'KYC documents incomplete. Please resubmit.',
      images: ['👧', '👧', '👧'],
      dividendEarned: 0,
      lastDividendDate: null
    },
    {
      id: 5,
      fullName: 'U Kyaw Zaw',
      email: 'kyaw.zaw@example.com',
      phone: '09-345678901',
      address: 'No. 567, Riverside Road, Inle',
      nrc: '12/ABAN(N)567890',
      dateOfBirth: '1972-12-05',
      shareClass: 'Preferred',
      shareQuantity: 4000,
      sharePrice: 10000,
      totalInvestment: 40000000,
      kycStatus: 'Verified',
      status: 'Approved',
      approvalDate: '2024-01-25',
      joinedDate: '2024-01-20',
      nomineeName: 'Daw Khin Khin',
      nomineeRelationship: 'Spouse',
      nomineePhone: '09-345678900',
      bankAccountName: 'Kyaw Zaw',
      bankName: 'KBZ Bank',
      bankAccountNumber: '345678901234',
      taxId: 'TAX345678901',
      notes: '',
      images: ['👨', '👨', '👨'],
      dividendEarned: 2400000,
      lastDividendDate: '2024-03-15'
    },
    {
      id: 6,
      fullName: 'Daw Hla Hla Myint',
      email: 'hla.myint@example.com',
      phone: '09-567890123',
      address: 'No. 89, 12th Street, Yangon',
      nrc: '12/ABAN(N)123789',
      dateOfBirth: '1988-07-25',
      shareClass: 'Common',
      shareQuantity: 1500,
      sharePrice: 10000,
      totalInvestment: 15000000,
      kycStatus: 'Pending',
      status: 'Pending',
      approvalDate: null,
      joinedDate: '2024-03-01',
      nomineeName: 'U Than Than',
      nomineeRelationship: 'Husband',
      nomineePhone: '09-567890122',
      bankAccountName: 'Hla Hla Myint',
      bankName: 'AYA Bank',
      bankAccountNumber: '567890123456',
      taxId: 'TAX567890123',
      notes: 'Under review',
      images: ['👩', '👩', '👩'],
      dividendEarned: 0,
      lastDividendDate: null
    }
  ]);

  // Helper function to check if a date falls within a selected range
  const isWithinDateRange = (joinedDate, range) => {
    if (range === 'all') return true;
    const date = new Date(joinedDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const startOfWeek = new Date(today);
    startOfWeek.setDate(today.getDate() - today.getDay()); // Sunday as start
    
    const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    const startOfYear = new Date(today.getFullYear(), 0, 1);
    
    switch(range) {
      case 'daily':
        return date.toDateString() === today.toDateString();
      case 'weekly':
        return date >= startOfWeek;
      case 'monthly':
        return date >= startOfMonth;
      case 'yearly':
        return date >= startOfYear;
      default:
        return true;
    }
  };

  // --- Statistics Logic (based on date filter) ---
  const [stats, setStats] = useState({
    totalApproved: 0,
    rejected: 0,
    pending: 0,
    totalInvestment: 0,
    totalDividend: 0,
    totalShares: 0
  });

  useEffect(() => {
    const calculateStats = () => {
      // Filter shareholders based on selected date range
      const filteredShareholders = shareholders.filter(s => 
        isWithinDateRange(s.joinedDate, filterDateRange)
      );
      
      const approvedList = filteredShareholders.filter(s => s.status === 'Approved');
      const pendingList = filteredShareholders.filter(s => s.status === 'Pending');
      const rejectedList = filteredShareholders.filter(s => s.status === 'Rejected');

      setStats({
        totalApproved: approvedList.length,
        pending: pendingList.length,
        rejected: rejectedList.length,
        totalInvestment: approvedList.reduce((sum, s) => sum + s.totalInvestment, 0),
        totalDividend: approvedList.reduce((sum, s) => sum + s.dividendEarned, 0),
        totalShares: approvedList.reduce((sum, s) => sum + s.shareQuantity, 0)
      });
    };
    calculateStats();
  }, [shareholders, filterDateRange]);

  const handleThemeChange = (isDark) => {
    setIsDarkMode(isDark);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
  }, [isDarkMode]);

  const [formData, setFormData] = useState({
    fullName: '', email: '', phone: '', address: '', nrc: '', dateOfBirth: '',
    shareClass: 'Common', shareQuantity: '', sharePrice: '10000', totalInvestment: '',
    nomineeName: '', nomineeRelationship: '', nomineePhone: '',
    bankAccountName: '', bankName: '', bankAccountNumber: '', taxId: '', notes: '', images: []
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const newData = { ...prev, [name]: value };
      if (name === 'shareQuantity' || name === 'sharePrice') {
        const qty = name === 'shareQuantity' ? value : prev.shareQuantity;
        const price = name === 'sharePrice' ? value : prev.sharePrice;
        newData.totalInvestment = (parseInt(qty) || 0) * (parseInt(price) || 0);
      }
      return newData;
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImages([...images, reader.result]);
        setFormData({ ...formData, images: [...formData.images, reader.result] });
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = (index) => {
    const newImages = images.filter((_, i) => i !== index);
    setImages(newImages);
    setFormData({ ...formData, images: newImages });
  };

  const handleAddShareholder = () => {
    if (formData.fullName && formData.email && formData.shareQuantity) {
      const newShareholder = {
        id: shareholders.length + 1,
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone || '',
        address: formData.address || '',
        nrc: formData.nrc || '',
        dateOfBirth: formData.dateOfBirth || '',
        shareClass: formData.shareClass,
        shareQuantity: parseInt(formData.shareQuantity),
        sharePrice: parseInt(formData.sharePrice) || 10000,
        totalInvestment: formData.totalInvestment || (parseInt(formData.shareQuantity) * 10000),
        kycStatus: 'Pending',
        status: 'Pending',
        approvalDate: null,
        joinedDate: new Date().toISOString().split('T')[0],
        nomineeName: formData.nomineeName || '',
        nomineeRelationship: formData.nomineeRelationship || '',
        nomineePhone: formData.nomineePhone || '',
        bankAccountName: formData.bankAccountName || '',
        bankName: formData.bankName || '',
        bankAccountNumber: formData.bankAccountNumber || '',
        taxId: formData.taxId || '',
        notes: formData.notes || '',
        images: formData.images.length > 0 ? formData.images : ['👤'],
        dividendEarned: 0,
        lastDividendDate: null
      };
      setShareholders([newShareholder, ...shareholders]);
      resetForm();
      setShowAddModal(false);
      alert('Shareholder registration submitted successfully! Awaiting approval.');
    } else {
      alert('Please fill in required fields: Full Name, Email, and Share Quantity');
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: '', email: '', phone: '', address: '', nrc: '', dateOfBirth: '',
      shareClass: 'Common', shareQuantity: '', sharePrice: '10000', totalInvestment: '',
      nomineeName: '', nomineeRelationship: '', nomineePhone: '',
      bankAccountName: '', bankName: '', bankAccountNumber: '', taxId: '', notes: '', images: []
    });
    setImages([]);
  };

  // Password Confirmation for Approve/Reject
  const openApprovePasswordModal = (id) => {
    setPendingAction('approve');
    setPendingShareholderId(id);
    setPasswordInput('');
    setPasswordError('');
    setShowPasswordModal(true);
  };

  const openRejectPasswordModal = (id) => {
    setPendingAction('reject');
    setPendingShareholderId(id);
    setPasswordInput('');
    setPasswordError('');
    setShowPasswordModal(true);
  };

  const handlePasswordConfirm = () => {
    if (passwordInput === ADMIN_PASSWORD) {
      setShareholders(shareholders.map(s => {
        if (s.id === pendingShareholderId) {
          if (pendingAction === 'approve') {
            return { ...s, status: 'Approved', kycStatus: 'Verified', approvalDate: new Date().toISOString().split('T')[0] };
          } else if (pendingAction === 'reject') {
            return { ...s, status: 'Rejected', kycStatus: 'Rejected' };
          }
        }
        return s;
      }));
      setShowPasswordModal(false);
      setPasswordInput('');
      setPendingAction(null);
      setPendingShareholderId(null);
    } else {
      setPasswordError('Incorrect Password!');
    }
  };

  const handleDeleteShareholder = (id) => {
    if (window.confirm('Are you sure you want to permanently delete this shareholder?')) {
      setShareholders(shareholders.filter(s => s.id !== id));
      alert('Shareholder deleted successfully!');
    }
  };

  const handleSelectAll = () => {
    if (selectedShareholderId === 'all') {
      setSelectedShareholderId(null);
    } else {
      setSelectedShareholderId('all');
    }
    setShowAllDropdown(false);
  };

  const toggleShareholderSelection = (id) => {
    if (selectedShareholderId === id) {
      setSelectedShareholderId(null);
    } else if (selectedShareholderId === 'all') {
      setSelectedShareholderId(id);
    } else {
      setSelectedShareholderId(id);
    }
  };

  // Updated filtering logic for table (includes date range)
  const filteredShareholders = shareholders.filter(s => {
    const matchesSearch = s.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.phone.includes(searchTerm) ||
      (s.nrc && s.nrc.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesStatus = filterStatus === 'all' || s.status === filterStatus;
    const matchesKyc = filterKycStatus === 'all' || s.kycStatus === filterKycStatus;
    const matchesShareClass = filterShareClass === 'all' || s.shareClass === filterShareClass;
    const matchesDate = isWithinDateRange(s.joinedDate, filterDateRange);
    return matchesSearch && matchesStatus && matchesKyc && matchesShareClass && matchesDate;
  });

  const getStatusBadgeClass = (status) => {
    switch(status) {
      case 'Approved': return 'status-badge approved';
      case 'Pending': return 'status-badge pending';
      case 'Rejected': return 'status-badge rejected';
      default: return 'status-badge';
    }
  };

  const getKycBadgeClass = (status) => {
    switch(status) {
      case 'Verified': return 'kyc-badge verified';
      case 'Pending': return 'kyc-badge pending';
      case 'Rejected': return 'kyc-badge rejected';
      default: return 'kyc-badge';
    }
  };

  const getShareClassBadge = (shareClass) => {
    switch(shareClass) {
      case 'Common': return 'share-badge common';
      case 'Preferred': return 'share-badge preferred';
      default: return 'share-badge';
    }
  };

  const formatCurrency = (value) => {
    if (value >= 10000000) {
      return `${(value / 10000000).toFixed(1)} Cr`;
    }
    if (value >= 1000000) {
      return `${(value / 1000000).toFixed(1)} M`;
    }
    if (value >= 1000) {
      return `${(value / 1000).toFixed(0)} K`;
    }
    return value.toString();
  };

  const handleViewDetails = (shareholder) => {
    setSelectedShareholderForEdit(shareholder);
    setShowEditModal(true);
  };

  const handleEditShareholder = (shareholder) => {
    setSelectedShareholderForEdit(shareholder);
    setFormData({
      fullName: shareholder.fullName,
      email: shareholder.email,
      phone: shareholder.phone || '',
      address: shareholder.address || '',
      nrc: shareholder.nrc || '',
      dateOfBirth: shareholder.dateOfBirth || '',
      shareClass: shareholder.shareClass,
      shareQuantity: shareholder.shareQuantity,
      sharePrice: shareholder.sharePrice,
      totalInvestment: shareholder.totalInvestment,
      kycStatus: shareholder.kycStatus,
      status: shareholder.status,
      nomineeName: shareholder.nomineeName || '',
      nomineeRelationship: shareholder.nomineeRelationship || '',
      nomineePhone: shareholder.nomineePhone || '',
      bankAccountName: shareholder.bankAccountName || '',
      bankName: shareholder.bankName || '',
      bankAccountNumber: shareholder.bankAccountNumber || '',
      taxId: shareholder.taxId || '',
      notes: shareholder.notes || '',
      images: shareholder.images || []
    });
    setImages(shareholder.images || []);
    setShowEditModal(true);
  };

  const handleUpdateShareholder = () => {
    if (selectedShareholderForEdit && formData.fullName) {
      const updatedShareholders = shareholders.map(s =>
        s.id === selectedShareholderForEdit.id
          ? {
              ...s,
              fullName: formData.fullName,
              email: formData.email,
              phone: formData.phone,
              address: formData.address,
              nrc: formData.nrc,
              dateOfBirth: formData.dateOfBirth,
              shareClass: formData.shareClass,
              shareQuantity: parseInt(formData.shareQuantity),
              sharePrice: parseInt(formData.sharePrice),
              totalInvestment: parseInt(formData.shareQuantity) * parseInt(formData.sharePrice),
              nomineeName: formData.nomineeName,
              nomineeRelationship: formData.nomineeRelationship,
              nomineePhone: formData.nomineePhone,
              bankAccountName: formData.bankAccountName,
              bankName: formData.bankName,
              bankAccountNumber: formData.bankAccountNumber,
              taxId: formData.taxId,
              notes: formData.notes,
              images: formData.images.length > 0 ? formData.images : s.images
            }
          : s
      );
      setShareholders(updatedShareholders);
      setShowEditModal(false);
      setSelectedShareholderForEdit(null);
      resetForm();
      alert('Shareholder information updated successfully!');
    }
  };

  // Get the label for current date filter
  const getDateFilterLabel = () => {
    switch(filterDateRange) {
      case 'daily': return 'Today';
      case 'weekly': return 'This Week';
      case 'monthly': return 'This Month';
      case 'yearly': return 'This Year';
      default: return 'All Time';
    }
  };

  return (
    <div className={`dashboard-container ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      <Header title="Shareholder Management" onThemeChange={handleThemeChange} />

      {/* Date Range Filter Buttons - Placed above stats cards */}
      <div className="date-range-filter-section">
        <div className="date-range-buttons">
          <button 
            className={`date-range-btn ${filterDateRange === 'daily' ? 'active' : ''}`} 
            onClick={() => setFilterDateRange('daily')}
          >
            <i className="bi bi-calendar-day"></i> Daily
          </button>
          <button 
            className={`date-range-btn ${filterDateRange === 'weekly' ? 'active' : ''}`} 
            onClick={() => setFilterDateRange('weekly')}
          >
            <i className="bi bi-calendar-week"></i> Weekly
          </button>
          <button 
            className={`date-range-btn ${filterDateRange === 'monthly' ? 'active' : ''}`} 
            onClick={() => setFilterDateRange('monthly')}
          >
            <i className="bi bi-calendar-month"></i> Monthly
          </button>
          <button 
            className={`date-range-btn ${filterDateRange === 'yearly' ? 'active' : ''}`} 
            onClick={() => setFilterDateRange('yearly')}
          >
            <i className="bi bi-calendar-year"></i> Yearly
          </button>
          <button 
            className={`date-range-btn ${filterDateRange === 'all' ? 'active' : ''}`} 
            onClick={() => setFilterDateRange('all')}
          >
            <i className="bi bi-calendar"></i> All
          </button>
        </div>
        <div className="date-range-info">
          <span className="info-badge">
            <i className="bi bi-funnel"></i> Showing: {getDateFilterLabel()}
          </span>
        </div>
      </div>

      {/* Main Statistics Cards - Updated based on date filter */}
      <div className="main-stats-cards">
        <div className="stat-card-mini">
          <div className="stat-icon-mini total"><i className="bi bi-people-fill"></i></div>
          <div className="stat-info-mini">
            <h3>{stats.totalApproved}</h3>
            <p>Total Shareholder</p>
          </div>
        </div>
        <div className="stat-card-mini">
          <div className="stat-icon-mini rejected"><i className="bi bi-x-circle-fill"></i></div>
          <div className="stat-info-mini">
            <h3>{stats.rejected}</h3>
            <p>Rejected</p>
          </div>
        </div>
        <div className="stat-card-mini">
          <div className="stat-icon-mini pending"><i className="bi bi-clock-history"></i></div>
          <div className="stat-info-mini">
            <h3>{stats.pending}</h3>
            <p>Pending</p>
          </div>
        </div>
        <div className="stat-card-mini">
          <div className="stat-icon-mini investment"><i className="bi bi-currency-dollar"></i></div>
          <div className="stat-info-mini">
            <h3>{formatCurrency(stats.totalInvestment)}</h3>
            <p>Total Investment</p>
          </div>
        </div>
        <div className="stat-card-mini">
          <div className="stat-icon-mini dividend"><i className="bi bi-gift-fill"></i></div>
          <div className="stat-info-mini">
            <h3>{formatCurrency(stats.totalDividend)}</h3>
            <p>Dividend Paid</p>
          </div>
        </div>
        <div className="stat-card-mini">
          <div className="stat-icon-mini shares"><i className="bi bi-pie-chart-fill"></i></div>
          <div className="stat-info-mini">
            <h3>{formatCurrency(stats.totalShares)}</h3>
            <p>Total Shares</p>
          </div>
        </div>
      </div>

      {/* Search and Action Buttons Row */}
      <div className="search-actions-row">
        <div className="search-bar-wrapper">
          <i className="bi bi-search search-icon"></i>
          <input type="text" placeholder="Search by name, email, phone or NRC..." className="search-input-full" value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
        </div>

        <div className="filter-group-simple">
          <select className="filter-select-simple" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
            <option value="all">All Status</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>
          <select className="filter-select-simple" value={filterKycStatus} onChange={(e) => setFilterKycStatus(e.target.value)}>
            <option value="all">All KYC</option>
            <option value="Verified">Verified</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>
          <select className="filter-select-simple" value={filterShareClass} onChange={(e) => setFilterShareClass(e.target.value)}>
            <option value="all">All Share Classes</option>
            <option value="Common">Common</option>
            <option value="Preferred">Preferred</option>
          </select>
        </div>
        
        <button className="action-btn add-btn" onClick={() => setShowAddModal(true)}><i className="bi bi-person-plus-fill"></i> New Shareholder</button>
        
        <div className="dropdown-wrapper">
          <button className="action-btn all-btn" onClick={() => setShowAllDropdown(!showAllDropdown)}><i className="bi bi-check-all"></i> All <i className="bi bi-chevron-down"></i></button>
          {showAllDropdown && (
            <div className="dropdown-menu">
              <button onClick={handleSelectAll}>Select All</button>
              <button onClick={() => { setSelectedShareholderId(null); setShowAllDropdown(false); }}>Deselect All</button>
            </div>
          )}
        </div>
      </div>

      {/* Shareholder Table */}
      <div className="shareholder-table-container">
        <div className="shareholder-table-wrapper">
          <table className="shareholder-data-table">
            <thead>
              <tr>
                <th className="checkbox-col"><input type="checkbox" checked={selectedShareholderId === 'all'} onChange={handleSelectAll} /></th>
                <th>Shareholder</th>
                <th>Contact</th>
                <th>Shares</th>
                <th>Investment</th>
                <th>Share Class</th>
                <th>KYC Status</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredShareholders.map((shareholder) => (
                <tr key={shareholder.id} className={selectedShareholderId === shareholder.id ? 'selected' : ''} onClick={() => toggleShareholderSelection(shareholder.id)}>
                  <td className="checkbox-col" onClick={(e) => e.stopPropagation()}>
                    <input type="checkbox" checked={selectedShareholderId === shareholder.id} onChange={() => toggleShareholderSelection(shareholder.id)} />
                  </td>
                  <td className="shareholder-cell">
                    <div className="shareholder-info">
                      <div className="shareholder-avatar">
                        {shareholder.images[0] && shareholder.images[0].startsWith('data:') ? (
                          <img src={shareholder.images[0]} alt={shareholder.fullName} />
                        ) : (
                          <span>{shareholder.images[0] || '👤'}</span>
                        )}
                      </div>
                      <div className="shareholder-details">
                        <div className="shareholder-name">{shareholder.fullName}</div>
                        <div className="shareholder-id">ID: {shareholder.id}</div>
                      </div>
                    </div>
                    </td>
                  <td className="contact-cell">
                    <div className="contact-email">{shareholder.email}</div>
                    <div className="contact-phone">{shareholder.phone}</div>
                    <div className="contact-nrc">{shareholder.nrc}</div>
                    </td>
                  <td className="shares-cell">
                    <div className="shares-quantity">{shareholder.shareQuantity.toLocaleString()}</div>
                    <div className="shares-price">@ {formatCurrency(shareholder.sharePrice)}/share</div>
                    </td>
                  <td className="investment-cell">
                    <div className="investment-amount">{formatCurrency(shareholder.totalInvestment)}</div>
                    {shareholder.dividendEarned > 0 && <div className="dividend-earned">Dividend: {formatCurrency(shareholder.dividendEarned)}</div>}
                    </td>
                  <td className="share-class-cell">
                    <span className={getShareClassBadge(shareholder.shareClass)}>{shareholder.shareClass}</span>
                    </td>
                  <td className="kyc-cell">
                    <span className={getKycBadgeClass(shareholder.kycStatus)}>{shareholder.kycStatus}</span>
                    </td>
                  <td className="status-cell">
                    <span className={getStatusBadgeClass(shareholder.status)}>{shareholder.status}</span>
                    </td>
                  <td className="actions-cell" onClick={(e) => e.stopPropagation()}>
                    {shareholder.status === 'Pending' && (
                      <>
                        <button className="action-icon approve" title="Approve Shareholder" onClick={() => openApprovePasswordModal(shareholder.id)}>
                          <i className="bi bi-check-lg"></i>
                        </button>
                        <button className="action-icon reject" title="Reject Shareholder" onClick={() => openRejectPasswordModal(shareholder.id)}>
                          <i className="bi bi-x-lg"></i>
                        </button>
                        <button className="action-icon edit" title="Edit Shareholder Info" onClick={() => handleEditShareholder(shareholder)}>
                          <i className="bi bi-pencil-square"></i>
                        </button>
                      </>
                    )}
                    <button className="action-icon view" title="View Details" onClick={() => handleViewDetails(shareholder)}>
                      <i className="bi bi-eye"></i>
                    </button>
                    <button className="action-icon delete" title="Delete Shareholder" onClick={() => handleDeleteShareholder(shareholder.id)}>
                      <i className="bi bi-trash"></i>
                    </button>
                    </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredShareholders.length === 0 && (
            <div className="empty-table-state">
              <i className="bi bi-people"></i>
              <p>No shareholders found for {getDateFilterLabel().toLowerCase()}</p>
            </div>
          )}
        </div>
      </div>

      {/* Password Confirmation Modal */}
      {showPasswordModal && (
        <div className="modal-overlay" onClick={() => setShowPasswordModal(false)}>
          <div className="modal-content small-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Admin Authentication Required</h2>
              <button className="close-btn" onClick={() => setShowPasswordModal(false)}><i className="bi bi-x-lg"></i></button>
            </div>
            <div className="modal-body">
              <div className="password-modal-icon"><i className="bi bi-shield-lock-fill"></i></div>
              <p className="password-modal-text">
                You are about to <strong>{pendingAction === 'approve' ? 'Approve' : 'Reject'}</strong> this shareholder.
                <br />Please enter your admin password to confirm.
              </p>
              <div className="form-group">
                <label>Admin Password</label>
                <input type="password" placeholder="Enter admin password" value={passwordInput} onChange={(e) => { setPasswordInput(e.target.value); setPasswordError(''); }} onKeyPress={(e) => e.key === 'Enter' && handlePasswordConfirm()} autoFocus />
                {passwordError && <div className="password-error"><i className="bi bi-exclamation-triangle-fill"></i>{passwordError}</div>}
              </div>
            </div>
            <div className="modal-footer">
              <button className="discard-btn" onClick={() => setShowPasswordModal(false)}>Cancel</button>
              <button className="add-item-btn" onClick={handlePasswordConfirm}>Confirm</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Shareholder Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content large-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Register New Shareholder</h2>
              <button className="close-btn" onClick={() => setShowAddModal(false)}><i className="bi bi-x-lg"></i></button>
            </div>
            <div className="modal-body">
              {/* Image Upload Section */}
              <div className="image-gallery-top">
                <label className="gallery-label">Profile Image</label>
                <div className="image-gallery-wrapper">
                  <div className="image-upload-box">
                    <input type="file" accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} id="image-upload-modal" />
                    <label htmlFor="image-upload-modal" className="upload-box"><i className="bi bi-plus-lg"></i><span>Add Photo</span></label>
                  </div>
                  <div className="image-scroll-container-horizontal">
                    {images.map((img, index) => (<div key={index} className="image-item"><img src={img} alt={`Preview ${index}`} /><button className="remove-image-btn" onClick={() => removeImage(index)}><i className="bi bi-x-lg"></i></button></div>))}
                  </div>
                </div>
              </div>

              {/* Personal Information */}
              <h3 className="form-section-title">Personal Information</h3>
              <div className="form-row">
                <div className="form-group"><label>Full Name *</label><input type="text" name="fullName" value={formData.fullName} onChange={handleInputChange} placeholder="Enter full name" /></div>
                <div className="form-group"><label>Email Address *</label><input type="email" name="email" value={formData.email} onChange={handleInputChange} placeholder="Enter email" /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Phone Number</label><input type="text" name="phone" value={formData.phone} onChange={handleInputChange} placeholder="Enter phone number" /></div>
                <div className="form-group"><label>Date of Birth</label><input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleInputChange} /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>NRC / Citizenship ID</label><input type="text" name="nrc" value={formData.nrc} onChange={handleInputChange} placeholder="Enter NRC number" /></div>
                <div className="form-group"><label>Address</label><input type="text" name="address" value={formData.address} onChange={handleInputChange} placeholder="Enter address" /></div>
              </div>

              {/* Share Information */}
              <h3 className="form-section-title">Share Information</h3>
              <div className="form-row">
                <div className="form-group"><label>Share Class</label><select name="shareClass" value={formData.shareClass} onChange={handleInputChange}><option value="Common">Common Shares</option><option value="Preferred">Preferred Shares</option></select></div>
                <div className="form-group"><label>Share Quantity *</label><input type="number" name="shareQuantity" value={formData.shareQuantity} onChange={handleInputChange} placeholder="Number of shares" /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Price per Share (MMK)</label><input type="number" name="sharePrice" value={formData.sharePrice} onChange={handleInputChange} placeholder="Price per share" /></div>
                <div className="form-group"><label>Total Investment (MMK)</label><input type="text" value={formData.totalInvestment?.toLocaleString()} readOnly disabled className="readonly-input" /></div>
              </div>

              {/* Nominee Information */}
              <h3 className="form-section-title">Nominee Information</h3>
              <div className="form-row">
                <div className="form-group"><label>Nominee Name</label><input type="text" name="nomineeName" value={formData.nomineeName} onChange={handleInputChange} placeholder="Nominee full name" /></div>
                <div className="form-group"><label>Relationship</label><input type="text" name="nomineeRelationship" value={formData.nomineeRelationship} onChange={handleInputChange} placeholder="Relationship" /></div>
              </div>
              <div className="form-group"><label>Nominee Phone</label><input type="text" name="nomineePhone" value={formData.nomineePhone} onChange={handleInputChange} placeholder="Nominee phone number" /></div>

              {/* Banking Information */}
              <h3 className="form-section-title">Banking Information</h3>
              <div className="form-row">
                <div className="form-group"><label>Bank Name</label><input type="text" name="bankName" value={formData.bankName} onChange={handleInputChange} placeholder="Bank name" /></div>
                <div className="form-group"><label>Account Name</label><input type="text" name="bankAccountName" value={formData.bankAccountName} onChange={handleInputChange} placeholder="Account holder name" /></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Account Number</label><input type="text" name="bankAccountNumber" value={formData.bankAccountNumber} onChange={handleInputChange} placeholder="Account number" /></div>
                <div className="form-group"><label>Tax ID / TIN</label><input type="text" name="taxId" value={formData.taxId} onChange={handleInputChange} placeholder="Tax identification number" /></div>
              </div>

              {/* Additional Notes */}
              <div className="form-group"><label>Notes / Comments</label><textarea name="notes" rows="3" value={formData.notes} onChange={handleInputChange} placeholder="Any additional notes..."></textarea></div>
            </div>
            <div className="modal-footer">
              <button className="discard-btn" onClick={() => setShowAddModal(false)}>Cancel</button>
              <button className="add-item-btn" onClick={handleAddShareholder}>Submit Application</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit/View Shareholder Modal */}
      {showEditModal && selectedShareholderForEdit && (
        <div className="modal-overlay" onClick={() => setShowEditModal(false)}>
          <div className="modal-content large-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>{selectedShareholderForEdit.status === 'Pending' ? 'Edit Shareholder Information' : 'Shareholder Details'}</h2>
              <button className="close-btn" onClick={() => setShowEditModal(false)}><i className="bi bi-x-lg"></i></button>
            </div>
            <div className="modal-body">
              {selectedShareholderForEdit.status === 'Pending' ? (
                <>
                  <h3 className="form-section-title">Share Information</h3>
                  <div className="form-row">
                    <div className="form-group"><label>Share Class</label><select name="shareClass" value={formData.shareClass} onChange={handleInputChange}><option value="Common">Common Shares</option><option value="Preferred">Preferred Shares</option></select></div>
                    <div className="form-group"><label>Share Quantity</label><input type="number" name="shareQuantity" value={formData.shareQuantity} onChange={handleInputChange} /></div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>Price per Share (MMK)</label><input type="number" name="sharePrice" value={formData.sharePrice} onChange={handleInputChange} /></div>
                    <div className="form-group"><label>Total Investment (MMK)</label><input type="text" value={(parseInt(formData.shareQuantity) * parseInt(formData.sharePrice)).toLocaleString()} readOnly disabled className="readonly-input" /></div>
                  </div>

                  <h3 className="form-section-title">Banking Information</h3>
                  <div className="form-row">
                    <div className="form-group"><label>Bank Name</label><input type="text" name="bankName" value={formData.bankName} onChange={handleInputChange} /></div>
                    <div className="form-group"><label>Account Name</label><input type="text" name="bankAccountName" value={formData.bankAccountName} onChange={handleInputChange} /></div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>Account Number</label><input type="text" name="bankAccountNumber" value={formData.bankAccountNumber} onChange={handleInputChange} /></div>
                    <div className="form-group"><label>Tax ID / TIN</label><input type="text" name="taxId" value={formData.taxId} onChange={handleInputChange} /></div>
                  </div>

                  <h3 className="form-section-title">Nominee Information</h3>
                  <div className="form-row">
                    <div className="form-group"><label>Nominee Name</label><input type="text" name="nomineeName" value={formData.nomineeName} onChange={handleInputChange} /></div>
                    <div className="form-group"><label>Relationship</label><input type="text" name="nomineeRelationship" value={formData.nomineeRelationship} onChange={handleInputChange} /></div>
                  </div>
                  <div className="form-group"><label>Nominee Phone</label><input type="text" name="nomineePhone" value={formData.nomineePhone} onChange={handleInputChange} /></div>

                  <div className="form-group"><label>Notes</label><textarea name="notes" rows="2" value={formData.notes} onChange={handleInputChange}></textarea></div>
                </>
              ) : (
                <div className="shareholder-detail-view">
                  <div className="detail-header">
                    <div className="detail-avatar-large">
                      {selectedShareholderForEdit.images[0] && selectedShareholderForEdit.images[0].startsWith('data:') ? (
                        <img src={selectedShareholderForEdit.images[0]} alt={selectedShareholderForEdit.fullName} />
                      ) : (
                        <span>{selectedShareholderForEdit.images[0] || '👤'}</span>
                      )}
                    </div>
                    <div className="detail-basic">
                      <h3>{selectedShareholderForEdit.fullName}</h3>
                      <p>ID: {selectedShareholderForEdit.id}</p>
                      <div className="detail-badges">
                        <span className={getStatusBadgeClass(selectedShareholderForEdit.status)}>{selectedShareholderForEdit.status}</span>
                        <span className={getKycBadgeClass(selectedShareholderForEdit.kycStatus)}>KYC: {selectedShareholderForEdit.kycStatus}</span>
                        <span className={getShareClassBadge(selectedShareholderForEdit.shareClass)}>{selectedShareholderForEdit.shareClass}</span>
                      </div>
                    </div>
                  </div>
                  <div className="detail-section"><h4>Personal Information</h4><div className="detail-grid">
                    <div><strong>Email:</strong> {selectedShareholderForEdit.email}</div>
                    <div><strong>Phone:</strong> {selectedShareholderForEdit.phone || '-'}</div>
                    <div><strong>NRC:</strong> {selectedShareholderForEdit.nrc || '-'}</div>
                    <div><strong>Date of Birth:</strong> {selectedShareholderForEdit.dateOfBirth || '-'}</div>
                    <div><strong>Address:</strong> {selectedShareholderForEdit.address || '-'}</div>
                    <div><strong>Joined Date:</strong> {selectedShareholderForEdit.joinedDate}</div>
                    {selectedShareholderForEdit.approvalDate && <div><strong>Approval Date:</strong> {selectedShareholderForEdit.approvalDate}</div>}
                  </div></div>
                  <div className="detail-section"><h4>Share Information</h4><div className="detail-grid">
                    <div><strong>Share Class:</strong> {selectedShareholderForEdit.shareClass}</div>
                    <div><strong>Share Quantity:</strong> {selectedShareholderForEdit.shareQuantity.toLocaleString()}</div>
                    <div><strong>Price per Share:</strong> {formatCurrency(selectedShareholderForEdit.sharePrice)} MMK</div>
                    <div><strong>Total Investment:</strong> {formatCurrency(selectedShareholderForEdit.totalInvestment)} MMK</div>
                    <div><strong>Dividend Earned:</strong> {formatCurrency(selectedShareholderForEdit.dividendEarned)} MMK</div>
                    {selectedShareholderForEdit.lastDividendDate && <div><strong>Last Dividend:</strong> {selectedShareholderForEdit.lastDividendDate}</div>}
                  </div></div>
                  <div className="detail-section"><h4>Nominee Information</h4><div className="detail-grid">
                    <div><strong>Name:</strong> {selectedShareholderForEdit.nomineeName || '-'}</div>
                    <div><strong>Relationship:</strong> {selectedShareholderForEdit.nomineeRelationship || '-'}</div>
                    <div><strong>Phone:</strong> {selectedShareholderForEdit.nomineePhone || '-'}</div>
                  </div></div>
                  <div className="detail-section"><h4>Banking Information</h4><div className="detail-grid">
                    <div><strong>Bank:</strong> {selectedShareholderForEdit.bankName || '-'}</div>
                    <div><strong>Account Name:</strong> {selectedShareholderForEdit.bankAccountName || '-'}</div>
                    <div><strong>Account Number:</strong> {selectedShareholderForEdit.bankAccountNumber || '-'}</div>
                    <div><strong>Tax ID:</strong> {selectedShareholderForEdit.taxId || '-'}</div>
                  </div></div>
                  {selectedShareholderForEdit.notes && <div className="detail-section"><h4>Notes</h4><p>{selectedShareholderForEdit.notes}</p></div>}
                </div>
              )}
            </div>
            <div className="modal-footer">
              <button className="discard-btn" onClick={() => setShowEditModal(false)}>
                {selectedShareholderForEdit.status === 'Pending' ? 'Cancel' : 'Close'}
              </button>
              {selectedShareholderForEdit.status === 'Pending' && (
                <button className="add-item-btn" onClick={handleUpdateShareholder}>Update Information</button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Shareholder;