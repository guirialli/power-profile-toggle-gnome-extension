{ pkgs ? import <nixpkgs> {} }:

pkgs.mkShell {
  # nativeBuildInputs são ferramentas necessárias para compilar (como pkg-config)
  # buildInputs são as bibliotecas que o seu projeto vai usar
  nativeBuildInputs = with pkgs; [
    pkg-config
  ];

  buildInputs = with pkgs; [
    glib
  ];

  shellHook = ''
    echo "Ambiente de desenvolvimento Nix carregado!"
    echo "Glib version: $(pkg-config --modversion glib-2.0)"
  '';
}
