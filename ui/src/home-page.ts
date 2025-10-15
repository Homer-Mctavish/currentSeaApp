import { appClientContext, Router, Routes } from "@darksoil-studio/holochain-elements";
import { AsyncResult, SignalWatcher } from "@darksoil-studio/holochain-signals";
import { EntryRecord } from "@darksoil-studio/holochain-utils";
import { AppClient, decodeHashFromBase64, encodeHashToBase64 } from "@holochain/client";
import { consume } from "@lit/context";
import { msg } from "@lit/localize";
import { css, html, LitElement } from "lit";
import { customElement, property } from "lit/decorators.js";
import { styleMap } from "lit/directives/style-map.js";

import "@darksoil-studio/holochain-elements/dist/elements/display-error.js";
import "@darksoil-studio/profiles-provider/dist/elements/agent-avatar.js";

import { isMobileContext } from "./context.js";
import "./overlay-page.js";
import { appStyles } from "./app-styles.js";

@customElement("home-page")
export class HomePage extends SignalWatcher(LitElement) {
  @consume({ context: appClientContext })
  client!: AppClient;

  @property()
  @consume({ context: isMobileContext })
  isMobile: boolean = false;

  router = new Router(this, [
    {
      path: "/",
      render: () =>
        html`
        <div class="column" style="flex: 1; align-items: center; justify-content: center;">
          <span>TODO: replace this with the content of your app.</span>
          <span>Maybe you want to import elements from one of the zome modules?</span>
        </div>
      `,
    },
    {
      path: "/my-profile",
      render: () =>
        html`<overlay-page
          .title=${msg("My Profile")}
          icon="back"
          @close-requested=${() => this.router.goto("/")}
        >
          <sl-card>
            <my-profile style="flex: 1"></my-profile>
          </sl-card>
        </overlay-page>`,
    },
  ]);

  render() {
    return html`
      <div class="column" style="flex: 1">
        <div class="row top-bar">
          <span class="title" style="flex: 1">${msg("Current Sea App")}</span>

          <div class="row" style="gap: 16px">
            <agent-avatar 
              @click=${() => this.router.goto("/my-profile")}
              .agentPubKey=${this.client.myPubKey}
            ></agent-avatar>
          </div>
        </div>

        ${this.router.outlet()}
      </div>
    `;
  }

  static styles = [
    css`
      :host {
        display: flex;
        flex: 1;
      }

    `,
    ...appStyles,
  ];
}
