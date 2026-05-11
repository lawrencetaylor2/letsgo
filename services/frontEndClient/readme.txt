In the Auth Server, we specify when the user has been authenticated they will be redirected
back to port 8081

This was specify in the yaml file configuration for oauth2 authorizationserver
              redirect-uris:
                - "http://127.0.0.1:8081/login/oauth2/code/spring"

Note the redirect-uri /spring must match the client id in the registration for the Auth.
   client-id: "spring"
