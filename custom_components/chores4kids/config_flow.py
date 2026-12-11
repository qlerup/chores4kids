from __future__ import annotations
import voluptuous as vol
from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.helpers.selector import SelectOptionDict, SelectSelector, SelectSelectorConfig, SelectSelectorMode
from .const import CONF_PARENT_USERS, DOMAIN

class Chores4KidsConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry):
        return ParentOptionsFlow()

    async def async_step_user(self, user_input=None):
        if user_input is not None:
            # Ingen konfiguration nødvendig – bare opret entry
            return self.async_create_entry(title="Chores4Kids", data={})
        return self.async_show_form(step_id="user", data_schema=vol.Schema({}))


class ParentOptionsFlow(config_entries.OptionsFlow):
    """The Home Assistant options-flow API requires an administrator."""

    async def async_step_init(self, user_input=None):
        users = sorted(
            (u for u in await self.hass.auth.async_get_users()
             if u.is_active and not u.system_generated and not u.is_admin),
            key=lambda u: (u.name or u.id).casefold(),
        )
        choices = [SelectOptionDict(value=u.id, label=u.name or u.id) for u in users]
        available = {u.id for u in users}
        options = self.config_entry.options
        errors = {}
        if user_input is not None:
            selected = user_input.get(CONF_PARENT_USERS, [])
            if isinstance(selected, list) and all(uid in available for uid in selected):
                return self.async_create_entry(
                    title="", data={**options, CONF_PARENT_USERS: list(dict.fromkeys(selected))}
                )
            errors[CONF_PARENT_USERS] = "invalid_parent"
        current = [uid for uid in options.get(CONF_PARENT_USERS, []) if uid in available]
        schema = vol.Schema({
            vol.Optional(CONF_PARENT_USERS, default=current): SelectSelector(
                SelectSelectorConfig(options=choices, multiple=True, mode=SelectSelectorMode.DROPDOWN)
            )
        })
        return self.async_show_form(step_id="init", data_schema=schema, errors=errors)
