{
  description = "Full Stack Development with Spring Boot 3 and React";

  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-26.05";

  outputs =
    { nixpkgs, ... }:
    let
      system = "x86_64-linux";
      pkgs = nixpkgs.legacyPackages.${system};
    in
    {
      devShells.${system}.default = pkgs.mkShell {
        packages = with pkgs; [
          nixfmt
          statix
          deadnix
          gitleaks
          nixd
          jdk17
          jdt-language-server
          nodejs
          gradle
          just
          mariadb
        ];
      };
    };
}
