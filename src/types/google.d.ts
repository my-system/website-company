// Google API Type Declarations
declare global {
  interface Window {
    gapi?: any;
  }
}

declare global {
  namespace gapi {
    function load(name: string, callback?: () => void): void;
    
    namespace auth2 {
      interface GoogleAuth {
        signIn(options?: any): Promise<GoogleUser>;
        getAuthInstance(): GoogleAuth;
        init(options: GoogleAuthConfig): Promise<void>;
      }
      
      interface GoogleUser {
        getBasicProfile(): GoogleBasicProfile;
        getAuthResponse(): any;
      }
      
      interface GoogleBasicProfile {
        getId(): string;
        getName(): string;
        getEmail(): string;
        getImageUrl(): string;
      }
      
      interface GoogleAuthConfig {
        client_id: string;
        scope: string;
      }
    }
  }
}
