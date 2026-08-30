import './index.css'

const PasswordListItem = props => {
  const {passwordListItemDetails, deletePasswordList, displayPassword} = props
  const {id, website, username, password} = passwordListItemDetails

  const deletePasswordItem = () => {
    deletePasswordList(id)
  }

  return (
    <li className="listItem">
      <div className="logo-info-conatiner">
        <h1 className="heading-logo">{website.toUpperCase()[0]}</h1>
        <div className="info-conatiner">
          <p className="website-heading">{website}</p>
          <p className="para">{username}</p>
          {displayPassword ? (
            <p className="password">{password}</p>
          ) : (
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png "
              alt="stars"
              className="star-img"
            />
          )}
        </div>
      </div>
      <button
        type="button"
        data-testid="delete"
        className="delete-btn"
        onClick={deletePasswordItem}
      >
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png "
          alt="delete"
          className="delete-img"
        />
      </button>
    </li>
  )
}

export default PasswordListItem
