import './index.css'
import {Component} from 'react'
import {v4 as uuidv4} from 'uuid'

import PasswordListItem from '../PasswordListItem'

class PasswordManager extends Component {
  state = {
    intialPasswordList: [],
    website: '',
    username: '',
    password: '',
    searchResult: '',
    isPasswordShow: false,
  }

  isPasswordShowOrHide = () => {
    this.setState(prevState => ({
      isPasswordShow: !prevState.isPasswordShow,
    }))
  }

  onSearchResults = event => {
    this.setState({searchResult: event.target.value})
  }

  deletePasswordList = id => {
    const {intialPasswordList} = this.state
    const updatedPasswordList = intialPasswordList.filter(
      eachItem => id !== eachItem.id,
    )

    this.setState({intialPasswordList: updatedPasswordList})
  }

  renderBottomImgIfEmpty = () => {
    const {intialPasswordList} = this.state

    if (intialPasswordList.length === 0) {
      return (
        <div className="no-password-img-para-conatiner">
          <img
            src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png "
            alt="no passwords"
            className="bottom-password-empty-img"
          />
          <p className="no-password-heading">No Passwords</p>
        </div>
      )
    }
    return null
  }

  onChangeWebsite = event => {
    this.setState({website: event.target.value})
  }

  onChangeUsername = event => {
    this.setState({username: event.target.value})
  }

  onChangePassword = event => {
    this.setState({password: event.target.value})
  }

  onAddNewPassword = event => {
    event.preventDefault()
    const {website, username, password} = this.state

    const newPasswordList = {
      id: uuidv4(),
      website,
      username,
      password,
    }

    this.setState(prevState => ({
      intialPasswordList: [...prevState.intialPasswordList, newPasswordList],
      website: '',
      username: '',
      password: '',
    }))
  }

  render() {
    const {
      intialPasswordList,
      website,
      username,
      password,
      isPasswordShow,
      searchResult,
    } = this.state

    const getSearchResults = intialPasswordList.filter(eachItem =>
      eachItem.username.toLowerCase().includes(searchResult.toLowerCase()),
    )

    return (
      <div className="app-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
          alt="app logo"
          className="heading-img"
        />
        <div className="top-password-container">
          <form className="form-container" onSubmit={this.onAddNewPassword}>
            <h1 className="heading">Add New Password</h1>
            <div className="img-input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png"
                alt="website"
                className="img"
              />
              <input
                type="text"
                className="inputEl"
                placeholder="Enter Website"
                onChange={this.onChangeWebsite}
                value={website}
              />
            </div>
            <div className="img-input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                alt="username"
                className="img"
              />
              <input
                type="text"
                className="inputEl"
                placeholder="Enter Username"
                onChange={this.onChangeUsername}
                value={username}
              />
            </div>
            <div className="img-input-container">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                alt="password"
                className="img"
              />
              <input
                type="password"
                className="inputEl"
                placeholder="Enter Password"
                onChange={this.onChangePassword}
                value={password}
              />
            </div>
            <button type="submit" className="add-btn">
              Add
            </button>
          </form>
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png"
            alt="password manager"
            className="top-container-password-home-img"
          />
        </div>
        <div className="bottom-password-container">
          <div className="heading-searchInput-container">
            <div className="heading-count-para-container">
              <h1 className="bottom-heading">Your Passwords</h1>
              <p className="count-para">{intialPasswordList.length}</p>
            </div>

            <div className="searchImg-searchInput-conatiner">
              <img
                src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png "
                alt="search"
                className="search-img"
              />
              <input
                type="search"
                placeholder="Search"
                className="search-input"
                onChange={this.onSearchResults}
              />
            </div>
          </div>
          <hr className="line" />
          <div className="check-box-conatiner">
            <input
              type="checkbox"
              id="checkBox"
              className="checkBox-ip"
              value="Bike"
              onClick={this.isPasswordShowOrHide}
            />
            <label htmlFor="checkBox" className="labelEl">
              Show passwords
            </label>
            <br />
          </div>
          {this.renderBottomImgIfEmpty()}
          <ul className="list-container">
            {getSearchResults.map(eachItem => (
              <PasswordListItem
                key={eachItem.id}
                passwordListItemDetails={eachItem}
                deletePasswordList={this.deletePasswordList}
                displayPassword={isPasswordShow}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default PasswordManager
