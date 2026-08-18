import {Component} from 'react'

import {v4} from 'uuid'

import PasswordItem from './components/PasswordItem'

import './App.css'

class App extends Component {
  state = {
    websiteInput: '',
    usernameInput: '',
    passwordInput: '',
    passwordList: [],
    searchInput: '',
    isChecked: false,
  }

  onChangeWebsite = event => {
    this.setState({websiteInput: event.target.value})
  }

  onChangeUsername = event => {
    this.setState({usernameInput: event.target.value})
  }

  onChangePassword = event => {
    this.setState({
      passwordInput: event.target.value,
    })
  }

  onChangeSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  deleteItem = id => {
    const {passwordList} = this.state

    const updatedList = passwordList.filter(eachList => eachList.id !== id)

    this.setState({passwordList: updatedList})
  }

  onChecked = () => {
    this.setState(prevState => {
      isChecked: !prevState.isChecked
    })
  }

  addDetails = event => {
    event.preventDefault()
    const {websiteInput, usernameInput, passwordInput, passwordList} =
      this.state

    const addNewDetails = {
      id: v4(),
      website: websiteInput,
      username: usernameInput,
      password: passwordInput,
    }

    this.setState(prevState => ({
      passwordList: [...prevState.passwordList, addNewDetails],
      websiteInput: '',
      passwordInput: '',
      usernameInput: '',
    }))
  }

  renderNoPasswordsView = () => {
    return (
      <div className="no-passwords-container">
        <img
          src="https://assets.ccbp.in/frontend/react-js/no-passwords-img.png"
          alt="no passwords"
          className="no-passwords-image"
        />

        <p className="content">No Passwords</p>
      </div>
    )
  }

  render() {
    const {
      websiteInput,
      usernameInput,
      passwordInput,
      passwordList,
      searchInput,
      isChecked,
    } = this.state

    const searchResult = passwordList.filter(each =>
      each.website.toLowerCase().includes(searchInput.toLowerCase()),
    )

    const count = searchResult.length

    return (
      <div className="bg-container">
        <div>
          <img
            src="https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png"
            alt="password manager logo"
            className="password-logo"
          />
        </div>
        <div className="header-card-container">
          <div>
            <form className="form-container" onSubmit={this.addDetails}>
              <h1 className="heading">Add New Password</h1>
              <div className="website-input-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png "
                  alt="password manager website"
                  className="website-image"
                />
                <div>
                  <hr className="line" />
                </div>
                <input
                  type="text"
                  className="website-input"
                  placeholder="Enter Website"
                  value={websiteInput}
                  onChange={this.onChangeWebsite}
                />
              </div>

              <div className="website-input-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png"
                  alt="password manager username"
                  className="website-image"
                />
                <div>
                  <hr className="line" />
                </div>
                <input
                  type="username"
                  className="website-input"
                  placeholder="Enter Username"
                  value={usernameInput}
                  onChange={this.onChangeUsername}
                />
              </div>

              <div className="website-input-container">
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png"
                  alt="password manager password"
                  className="website-image"
                />
                <div>
                  <hr className="line" />
                </div>
                <input
                  type="password"
                  className="website-input"
                  placeholder="Enter Password"
                  value={passwordInput}
                  onChange={this.onChangePassword}
                />
              </div>
              <div className="add-button">
                <button type="submit" className="button">
                  Add
                </button>
              </div>
            </form>
          </div>
          <div>
            <img
              src="https://assets.ccbp.in/frontend/react-js/password-manager-lg-img.png "
              alt="password manager"
              className="header-password-logo"
            />
          </div>
        </div>
        <div className="bottom-card-container">
          <div className="bottom-header-container">
            <div>
              <p className="your-password">
                Your Passwords <span className="password-length">{count}</span>
              </p>
            </div>
            <div className="search-field-container">
              <div>
                <img
                  src="https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png"
                  alt="search icon"
                  className="search-image"
                />
              </div>
              <div>
                <hr className="line" />
              </div>
              <div>
                <input
                  type="search"
                  placeholder="Search"
                  className="search-input"
                  onChange={this.onChangeSearchInput}
                  value={searchInput}
                />
              </div>
            </div>
          </div>
          <div>
            <hr />
          </div>
          <div className="show-passwords">
            <input
              type="checkbox"
              id="checkbox"
              onChange={this.onChecked}
              checked={isChecked}
            />
            <label htmlFor="checkbox" className="show-password">
              Show passwords
            </label>
          </div>
          {count === 0 ? (
            this.renderNoPasswordsView()
          ) : (
            <ul>
              {searchResult.map(eachList => (
                <PasswordItem
                  passwordDetails={eachList}
                  key={eachList.id}
                  deleteItem={this.deleteItem}
                  isChecked={isChecked}
                />
              ))}
            </ul>
          )}
        </div>
      </div>
    )
  }
}

export default App
